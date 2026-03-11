#!/usr/bin/env node
/**
 * Re-downloads all images from Hashnode CDN with proper browser headers.
 * Reads the original URLs from Hashnode GraphQL API, downloads them,
 * and updates markdown files with local paths.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const matter = require('gray-matter');

const BLOG_HOST = 'blog.jyotiprakash.org';
const POSTS_DIR = path.join(__dirname, '..', 'src', 'posts');
const IMAGES_DIR = path.join(__dirname, '..', 'src', 'assets', 'images');

const BROWSER_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
  'Referer': 'https://blog.jyotiprakash.org/',
};

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    if (!url || url.startsWith('data:')) return resolve(null);
    const urlObj = new URL(url);
    const options = {
      hostname: urlObj.hostname,
      path: urlObj.pathname + urlObj.search,
      headers: { ...BROWSER_HEADERS, Host: urlObj.hostname },
    };
    https.get(options, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadImage(response.headers.location, dest).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error(`HTTP ${response.statusCode} for ${url}`));
      }
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => { file.close(); resolve(dest); });
    }).on('error', reject);
  });
}

function gqlRequest(query, variables = {}) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ query, variables });
    const options = {
      hostname: 'gql.hashnode.com',
      path: '/',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        const parsed = JSON.parse(data);
        if (parsed.errors) reject(new Error(JSON.stringify(parsed.errors)));
        else resolve(parsed.data);
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function fetchPostMarkdown(slug) {
  const data = await gqlRequest(`
    query { publication(host: "${BLOG_HOST}") { post(slug: "${slug}") { content { markdown } coverImage { url } } } }
  `);
  return data.publication?.post;
}

// Extract image URLs from original hashnode markdown
function extractImageUrls(markdown) {
  const urls = [];
  const regex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    let url = match[2];
    // Remove hashnode's align="center" suffix
    url = url.replace(/\s+align="[^"]*"/, '');
    if (url.startsWith('http')) {
      urls.push(url);
    }
  }
  return urls;
}

async function main() {
  // Find posts that have images (check existing local image dirs)
  const postFiles = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'));

  let totalDownloaded = 0;
  let totalFailed = 0;

  for (const file of postFiles) {
    const filePath = path.join(POSTS_DIR, file);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const { data } = matter(raw);
    const slug = data.slug;

    // Check if this post has any image references
    const localImgRefs = raw.match(/\/assets\/images\//g);
    const coverRef = data.coverImage && data.coverImage.startsWith('assets/');

    if (!localImgRefs && !coverRef) continue;

    console.log(`\nProcessing: ${slug}`);

    // Fetch original markdown from Hashnode
    const post = await fetchPostMarkdown(slug);
    if (!post) {
      console.log('  Could not fetch from Hashnode, skipping');
      continue;
    }

    const originalUrls = extractImageUrls(post.content.markdown);
    const postImgDir = path.join(IMAGES_DIR, slug);
    fs.mkdirSync(postImgDir, { recursive: true });

    // Re-download each image
    for (let i = 0; i < originalUrls.length; i++) {
      const url = originalUrls[i];
      const ext = path.extname(new URL(url).pathname) || '.png';
      const imgName = `img-${i}${ext}`;
      const imgPath = path.join(postImgDir, imgName);

      try {
        await downloadImage(url, imgPath);
        // Verify it's actually an image
        const buf = fs.readFileSync(imgPath);
        if (buf.length < 100 || buf.toString('utf-8', 0, 50).includes('<?xml') || buf.toString('utf-8', 0, 50).includes('AccessDenied')) {
          throw new Error('Not a valid image');
        }
        totalDownloaded++;
      } catch (e) {
        console.log(`  Failed img-${i}: ${e.message}`);
        totalFailed++;
      }
    }

    // Re-download cover image
    if (post.coverImage?.url) {
      const coverUrl = post.coverImage.url;
      const ext = path.extname(new URL(coverUrl).pathname) || '.jpg';
      const coverPath = path.join(postImgDir, `cover${ext}`);
      try {
        await downloadImage(coverUrl, coverPath);
        const buf = fs.readFileSync(coverPath);
        if (buf.length < 100 || buf.toString('utf-8', 0, 50).includes('<?xml')) {
          throw new Error('Not a valid image');
        }
        console.log(`  Cover downloaded`);
        totalDownloaded++;
      } catch (e) {
        console.log(`  Cover failed: ${e.message}`);
        totalFailed++;
      }
    }

    console.log(`  Downloaded ${originalUrls.length} images`);
  }

  console.log(`\nDone! Downloaded: ${totalDownloaded}, Failed: ${totalFailed}`);
}

main().catch(err => { console.error(err); process.exit(1); });
