#!/usr/bin/env node
/**
 * Migration script: Fetches all posts from Hashnode GraphQL API
 * and saves them as markdown files with frontmatter.
 *
 * Usage: node scripts/migrate.js
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const HASHNODE_GQL = 'https://gql.hashnode.com';
const BLOG_HOST = 'blog.jyotiprakash.org';
const POSTS_DIR = path.join(__dirname, '..', 'src', 'posts');
const IMAGES_DIR = path.join(__dirname, '..', 'src', 'assets', 'images');

function gqlRequest(query, variables = {}) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ query, variables });
    const url = new URL(HASHNODE_GQL);
    const options = {
      hostname: url.hostname,
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.errors) {
            reject(new Error(JSON.stringify(parsed.errors, null, 2)));
          } else {
            resolve(parsed.data);
          }
        } catch (e) {
          reject(new Error(`Failed to parse response: ${data.substring(0, 500)}`));
        }
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    if (!url || url.startsWith('data:')) return resolve(null);
    const proto = url.startsWith('https') ? https : require('http');
    const file = fs.createWriteStream(dest);
    proto.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        fs.unlinkSync(dest);
        return downloadFile(response.headers.location, dest).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => { file.close(); resolve(dest); });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

const POSTS_QUERY = `
  query GetPosts($host: String!, $first: Int!, $after: String) {
    publication(host: $host) {
      id
      title
      descriptionSEO
      about {
        markdown
      }
      posts(first: $first, after: $after) {
        totalDocuments
        pageInfo {
          hasNextPage
          endCursor
        }
        edges {
          node {
            id
            title
            slug
            url
            brief
            publishedAt
            updatedAt
            readTimeInMinutes
            content {
              markdown
              html
            }
            coverImage {
              url
              attribution
            }
            tags {
              name
              slug
            }
            series {
              name
              slug
            }
            seo {
              title
              description
            }
            ogMetaData {
              image
            }
            subtitle
          }
        }
      }
    }
  }
`;

async function fetchAllPosts() {
  let allPosts = [];
  let after = null;
  let hasNext = true;
  let page = 1;

  while (hasNext) {
    console.log(`Fetching page ${page}...`);
    const data = await gqlRequest(POSTS_QUERY, {
      host: BLOG_HOST,
      first: 20,
      after: after,
    });

    const publication = data.publication;
    if (!publication) {
      console.error('Publication not found for host:', BLOG_HOST);
      process.exit(1);
    }

    const posts = publication.posts;
    const edges = posts.edges || [];
    allPosts.push(...edges.map((e) => e.node));

    hasNext = posts.pageInfo.hasNextPage;
    after = posts.pageInfo.endCursor;
    page++;

    // Save publication meta on first page
    if (page === 2) {
      const meta = {
        title: publication.title,
        descriptionSEO: publication.descriptionSEO,
        about: publication.about?.markdown,
      };
      fs.writeFileSync(
        path.join(__dirname, '..', 'src', 'publication.json'),
        JSON.stringify(meta, null, 2)
      );
      console.log(`Publication: "${meta.title}"`);
    }
  }

  console.log(`Fetched ${allPosts.length} posts total.`);
  return allPosts;
}

function sanitizeFilename(slug) {
  return slug.replace(/[^a-z0-9-]/g, '-');
}

async function downloadPostImages(post) {
  const postImgDir = path.join(IMAGES_DIR, sanitizeFilename(post.slug));
  fs.mkdirSync(postImgDir, { recursive: true });

  const downloaded = {};

  // Download cover image
  if (post.coverImage?.url) {
    const ext = path.extname(new URL(post.coverImage.url).pathname) || '.jpg';
    const coverPath = path.join(postImgDir, `cover${ext}`);
    try {
      await downloadFile(post.coverImage.url, coverPath);
      downloaded['__cover__'] = path.relative(
        path.join(__dirname, '..', 'src'),
        coverPath
      );
      console.log(`  Downloaded cover image`);
    } catch (e) {
      console.warn(`  Failed to download cover: ${e.message}`);
    }
  }

  // Find and download all images in markdown
  const imgRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  let match;
  let imgIndex = 0;
  const markdown = post.content?.markdown || '';

  while ((match = imgRegex.exec(markdown)) !== null) {
    const imgUrl = match[2];
    if (imgUrl.startsWith('data:') || imgUrl.startsWith('#')) continue;
    try {
      const urlObj = new URL(imgUrl);
      const ext = path.extname(urlObj.pathname) || '.png';
      const imgName = `img-${imgIndex}${ext}`;
      const imgPath = path.join(postImgDir, imgName);
      await downloadFile(imgUrl, imgPath);
      downloaded[imgUrl] = path.relative(
        path.join(__dirname, '..', 'src'),
        imgPath
      );
      imgIndex++;
    } catch (e) {
      // might be a relative URL or invalid, skip
    }
  }

  return downloaded;
}

function replaceImageUrls(markdown, imageMap, slug) {
  let result = markdown;
  for (const [originalUrl, localPath] of Object.entries(imageMap)) {
    if (originalUrl === '__cover__') continue;
    // In the built site, images will be at /assets/images/<slug>/img-N.ext
    const siteUrl = '/' + localPath;
    result = result.split(originalUrl).join(siteUrl);
  }
  return result;
}

function postToFrontmatter(post, imageMap) {
  const fm = {
    title: post.title,
    slug: post.slug,
    date: post.publishedAt,
    updated: post.updatedAt,
    brief: post.brief,
    subtitle: post.subtitle || '',
    readTime: post.readTimeInMinutes,
    tags: (post.tags || []).map((t) => t.name),
    tagSlugs: (post.tags || []).map((t) => t.slug),
    series: post.series?.name || null,
    seriesSlug: post.series?.slug || null,
    seoTitle: post.seo?.title || post.title,
    seoDescription: post.seo?.description || post.brief,
    coverImage: imageMap['__cover__'] || post.coverImage?.url || null,
    coverAttribution: post.coverImage?.attribution || null,
    originalUrl: post.url,
  };

  const lines = ['---'];
  for (const [key, value] of Object.entries(fm)) {
    if (value === null || value === undefined || value === '') continue;
    if (Array.isArray(value)) {
      lines.push(`${key}:`);
      value.forEach((v) => lines.push(`  - "${v.replace(/"/g, '\\"')}"`));
    } else if (typeof value === 'number') {
      lines.push(`${key}: ${value}`);
    } else {
      lines.push(`${key}: "${String(value).replace(/"/g, '\\"')}"`);
    }
  }
  lines.push('---');
  return lines.join('\n');
}

async function main() {
  fs.mkdirSync(POSTS_DIR, { recursive: true });
  fs.mkdirSync(IMAGES_DIR, { recursive: true });

  console.log(`Migrating blog from ${BLOG_HOST}...\n`);

  const posts = await fetchAllPosts();

  // Collect all series and tags
  const seriesMap = {};
  const tagsMap = {};

  for (const post of posts) {
    console.log(`\nProcessing: "${post.title}" (/${post.slug})`);

    // Track series
    if (post.series) {
      if (!seriesMap[post.series.slug]) {
        seriesMap[post.series.slug] = {
          name: post.series.name,
          slug: post.series.slug,
          posts: [],
        };
      }
      seriesMap[post.series.slug].posts.push(post.slug);
    }

    // Track tags
    for (const tag of post.tags || []) {
      if (!tagsMap[tag.slug]) {
        tagsMap[tag.slug] = { name: tag.name, slug: tag.slug, count: 0 };
      }
      tagsMap[tag.slug].count++;
    }

    // Download images
    const imageMap = await downloadPostImages(post);

    // Process markdown
    let markdown = post.content?.markdown || '';
    markdown = replaceImageUrls(markdown, imageMap, post.slug);

    // Create frontmatter + content
    const frontmatter = postToFrontmatter(post, imageMap);
    const fileContent = `${frontmatter}\n\n${markdown}`;
    const filePath = path.join(POSTS_DIR, `${sanitizeFilename(post.slug)}.md`);
    fs.writeFileSync(filePath, fileContent);
    console.log(`  Saved to ${path.relative(process.cwd(), filePath)}`);
  }

  // Save series and tags metadata
  fs.writeFileSync(
    path.join(__dirname, '..', 'src', 'series.json'),
    JSON.stringify(seriesMap, null, 2)
  );
  fs.writeFileSync(
    path.join(__dirname, '..', 'src', 'tags.json'),
    JSON.stringify(tagsMap, null, 2)
  );

  console.log(`\n✓ Migration complete!`);
  console.log(`  ${posts.length} posts saved`);
  console.log(`  ${Object.keys(seriesMap).length} series found`);
  console.log(`  ${Object.keys(tagsMap).length} tags found`);
  console.log(`\nRun "npm run build" to generate the static site.`);
}

main().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
