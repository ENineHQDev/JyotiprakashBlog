#!/usr/bin/env node
/**
 * Static site generator: Reads markdown posts and generates HTML.
 * Outputs to dist/ directory, ready for GitHub Pages.
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { Marked } = require('marked');
const { markedHighlight } = require('marked-highlight');
const hljs = require('highlight.js');
const katex = require('katex');

const SRC_DIR = path.join(__dirname, '..', 'src');
const DIST_DIR = path.join(__dirname, '..', 'dist');
const POSTS_DIR = path.join(SRC_DIR, 'posts');
const TEMPLATES_DIR = path.join(SRC_DIR, 'templates');

// ---------- Markdown setup ----------

const marked = new Marked(
  markedHighlight({
    langPrefix: 'hljs language-',
    highlight(code, lang) {
      if (lang === 'mermaid') return code;
      if (lang && hljs.getLanguage(lang)) {
        return hljs.highlight(code, { language: lang }).value;
      }
      return hljs.highlightAuto(code).value;
    },
  })
);

// Custom renderer for ASCII art preservation and image handling
const renderer = {
  code(token) {
    // Mermaid diagrams - render client-side (raw text, no escaping)
    if (token.lang === 'mermaid') {
      return `<pre class="mermaid">${token.text}</pre>`;
    }
    // Preserve ASCII art in code blocks without language
    if (!token.lang || token.lang === 'text' || token.lang === 'ascii' || token.lang === 'plaintext') {
      return `<pre class="ascii-art"><code>${escapeHtml(token.text)}</code></pre>`;
    }
    const highlighted = token.lang && hljs.getLanguage(token.lang)
      ? hljs.highlight(token.text, { language: token.lang }).value
      : hljs.highlightAuto(token.text).value;
    return `<pre><code class="hljs language-${token.lang || 'auto'}">${highlighted}</code></pre>`;
  },
  image(token) {
    const alt = token.text || '';
    let src = token.href || '';
    // Fix relative paths for the built site
    if (src.startsWith('assets/')) {
      src = '/' + src;
    }
    return `<figure class="post-image">
      <img src="${src}" alt="${escapeHtml(alt)}" loading="lazy" />
      ${alt ? `<figcaption>${escapeHtml(alt)}</figcaption>` : ''}
    </figure>`;
  },
};

marked.use({ renderer });

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---------- KaTeX math processing ----------

function processMath(markdown) {
  // Process display math: $$ ... $$ (multiline)
  let result = markdown.replace(/\$\$([\s\S]*?)\$\$/g, (match, math) => {
    try {
      return `<div class="math-display">${katex.renderToString(math.trim(), {
        displayMode: true,
        throwOnError: false,
        trust: true,
      })}</div>`;
    } catch (e) {
      return `<div class="math-display math-error">${escapeHtml(math)}</div>`;
    }
  });

  // Process display math: \[ ... \]
  result = result.replace(/\\\[([\s\S]*?)\\\]/g, (match, math) => {
    try {
      return `<div class="math-display">${katex.renderToString(math.trim(), {
        displayMode: true,
        throwOnError: false,
        trust: true,
      })}</div>`;
    } catch (e) {
      return `<div class="math-display math-error">${escapeHtml(math)}</div>`;
    }
  });

  // Process inline math: \( ... \)
  result = result.replace(/\\\((.*?)\\\)/g, (match, math) => {
    try {
      return `<span class="math-inline">${katex.renderToString(math.trim(), {
        displayMode: false,
        throwOnError: false,
        trust: true,
      })}</span>`;
    } catch (e) {
      return `<span class="math-inline math-error">${escapeHtml(math)}</span>`;
    }
  });

  // Process inline math: single $ ... $ (but not $$)
  // Be careful not to match currency or other $ uses
  result = result.replace(/(?<!\$)\$(?!\$)([^\n$]+?)\$(?!\$)/g, (match, math) => {
    // Skip if it looks like a currency amount
    if (/^\d+([.,]\d+)?$/.test(math.trim())) return match;
    try {
      return `<span class="math-inline">${katex.renderToString(math.trim(), {
        displayMode: false,
        throwOnError: false,
        trust: true,
      })}</span>`;
    } catch (e) {
      return match; // Leave as-is if it fails (probably not math)
    }
  });

  return result;
}

// ---------- Template engine ----------

function loadTemplate(name) {
  return fs.readFileSync(path.join(TEMPLATES_DIR, `${name}.html`), 'utf-8');
}

function render(template, vars) {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.split(`{{${key}}}`).join(value ?? '');
  }
  return result;
}

// ---------- Build ----------

function readAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) {
    console.error('No posts directory found. Run "npm run migrate" first.');
    process.exit(1);
  }

  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'));
  const posts = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf-8');
    const { data, content } = matter(raw);
    posts.push({ meta: data, content, file });
  }

  // Sort by date descending
  posts.sort((a, b) => new Date(b.meta.date) - new Date(a.meta.date));
  return posts;
}

function groupBySeries(posts) {
  const groups = {};
  const ungrouped = [];

  for (const post of posts) {
    if (post.meta.series) {
      const key = post.meta.seriesSlug || post.meta.series;
      if (!groups[key]) {
        groups[key] = { name: post.meta.series, slug: key, posts: [] };
      }
      groups[key].posts.push(post);
    } else {
      ungrouped.push(post);
    }
  }

  return { groups, ungrouped };
}

function groupByTag(posts) {
  const tagMap = {};
  for (const post of posts) {
    for (const tag of post.meta.tags || []) {
      if (!tagMap[tag]) tagMap[tag] = [];
      tagMap[tag].push(post);
    }
  }
  return tagMap;
}

function sanitizeTagSlug(tag) {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function buildPostHtml(post, postTemplate, layoutTemplate) {
  // Process math before markdown
  let content = processMath(post.content);
  // Render markdown to HTML
  const contentHtml = marked.parse(content);

  const coverHtml = post.meta.coverImage
    ? `<div class="post-cover"><img src="/${post.meta.coverImage}" alt="${escapeHtml(post.meta.title)}" /></div>`
    : '';

  const tagsHtml = (post.meta.tags || [])
    .map((t) => `<a href="/tags/${encodeURIComponent(sanitizeTagSlug(t))}.html" class="tag">${escapeHtml(t)}</a>`)
    .join('');

  const seriesHtml = post.meta.series
    ? `<a href="/series/${post.meta.seriesSlug}.html" class="series-badge">${escapeHtml(post.meta.series)}</a>`
    : '';

  const postBody = render(postTemplate, {
    title: escapeHtml(post.meta.title),
    subtitle: post.meta.subtitle ? `<p class="post-subtitle">${escapeHtml(post.meta.subtitle)}</p>` : '',
    date: formatDate(post.meta.date),
    readTime: post.meta.readTime ? `${post.meta.readTime} min read` : '',
    coverImage: coverHtml,
    tags: tagsHtml,
    series: seriesHtml,
    content: contentHtml,
  });

  return render(layoutTemplate, {
    title: post.meta.seoTitle || post.meta.title,
    description: post.meta.seoDescription || post.meta.brief || '',
    ogImage: post.meta.coverImage ? `/${post.meta.coverImage}` : '',
    canonical: `/${post.meta.slug}`,
    body: postBody,
    bodyClass: 'post-page',
  });
}

function buildPostCard(post) {
  const coverImg = post.meta.coverImage
    ? `<img src="/${post.meta.coverImage}" alt="" class="card-cover" loading="lazy" />`
    : '';

  const tags = (post.meta.tags || [])
    .slice(0, 3)
    .map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`)
    .join('');

  return `
    <a href="/${post.meta.slug}" class="post-card">
      ${coverImg}
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(post.meta.title)}</h3>
        <p class="card-brief">${escapeHtml(post.meta.brief || '').substring(0, 150)}${(post.meta.brief || '').length > 150 ? '...' : ''}</p>
        <div class="card-meta">
          <time>${formatDate(post.meta.date)}</time>
          ${post.meta.readTime ? `<span>${post.meta.readTime} min read</span>` : ''}
        </div>
        <div class="card-tags">${tags}</div>
      </div>
    </a>
  `;
}

function buildHomepage(posts, layoutTemplate) {
  // Load curated homepage config
  const homepageConfig = JSON.parse(
    fs.readFileSync(path.join(SRC_DIR, 'homepage.json'), 'utf-8')
  );

  // Build a slug -> post lookup
  const postMap = {};
  for (const post of posts) {
    postMap[post.meta.slug] = post;
  }

  let sectionsHtml = '';
  const navItems = [];

  for (const cat of homepageConfig.categories) {
    navItems.push(
      `<a href="#${cat.id}" class="nav-item">${escapeHtml(cat.title)}</a>`
    );

    // Build ordered list items (title only, numbered)
    const listItems = [];
    for (let i = 0; i < cat.posts.length; i++) {
      const slug = cat.posts[i];
      const post = postMap[slug];
      if (!post) {
        console.warn(`  Warning: post "${slug}" not found, skipping`);
        continue;
      }
      listItems.push(`
        <li>
          <a href="/${slug}" class="post-list-link">
            <span class="post-number">${i + 1}</span>
            <span class="post-title-text">${escapeHtml(post.meta.title)}</span>
          </a>
        </li>
      `);
    }

    sectionsHtml += `
      <section class="topic-section" id="${cat.id}">
        <div class="section-header">
          <h2>${escapeHtml(cat.title)}</h2>
          <p class="section-desc">${escapeHtml(cat.description)}</p>
          <span class="post-count">${listItems.length} posts</span>
        </div>
        <div class="post-list-scroll">
          <ol class="post-list">
            ${listItems.join('')}
          </ol>
        </div>
      </section>
    `;
  }

  const homepageBody = `
    <div class="homepage">
      <header class="hero">
        <h1>Jyotiprakash's Blog</h1>
        <p class="hero-subtitle">Exploring systems, code, and ideas</p>
        <nav class="topic-nav">
          ${navItems.join('\n          ')}
        </nav>
      </header>
      <main class="sections-container">
        ${sectionsHtml}
      </main>
    </div>
  `;

  return render(layoutTemplate, {
    title: "Jyotiprakash's Blog",
    description: 'Exploring systems, code, and ideas',
    ogImage: '',
    canonical: '/',
    body: homepageBody,
    bodyClass: 'home-page',
  });
}

function buildSeriesPage(series, layoutTemplate) {
  const cardsHtml = series.posts.map(buildPostCard).join('');
  const body = `
    <div class="listing-page">
      <header class="listing-header">
        <a href="/" class="back-link">&larr; Home</a>
        <h1>${escapeHtml(series.name)}</h1>
        <p class="listing-count">${series.posts.length} posts in this series</p>
      </header>
      <div class="cards-grid">${cardsHtml}</div>
    </div>
  `;

  return render(layoutTemplate, {
    title: `${series.name} - Jyotiprakash's Blog`,
    description: `All posts in the ${series.name} series`,
    ogImage: '',
    canonical: `/series/${series.slug}`,
    body,
    bodyClass: 'listing-page',
  });
}

function buildTagPage(tag, tagSlug, posts, layoutTemplate) {
  const cardsHtml = posts.map(buildPostCard).join('');
  const body = `
    <div class="listing-page">
      <header class="listing-header">
        <a href="/" class="back-link">&larr; Home</a>
        <h1>#${escapeHtml(tag)}</h1>
        <p class="listing-count">${posts.length} posts</p>
      </header>
      <div class="cards-grid">${cardsHtml}</div>
    </div>
  `;

  return render(layoutTemplate, {
    title: `${tag} - Jyotiprakash's Blog`,
    description: `Posts tagged with ${tag}`,
    ogImage: '',
    canonical: `/tags/${tagSlug}`,
    body,
    bodyClass: 'listing-page',
  });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  console.log('Building static site...\n');

  // Clean dist
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true });
  }
  fs.mkdirSync(DIST_DIR, { recursive: true });

  // Load templates
  const layoutTemplate = loadTemplate('layout');
  const postTemplate = loadTemplate('post');

  // Read posts
  const posts = readAllPosts();
  console.log(`Found ${posts.length} posts`);

  // Build individual post pages (preserve slugs!)
  for (const post of posts) {
    const html = buildPostHtml(post, postTemplate, layoutTemplate);
    const postDir = path.join(DIST_DIR, post.meta.slug);
    fs.mkdirSync(postDir, { recursive: true });
    fs.writeFileSync(path.join(postDir, 'index.html'), html);
    console.log(`  Built /${post.meta.slug}/`);
  }

  // Build homepage
  const homepageHtml = buildHomepage(posts, layoutTemplate);
  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), homepageHtml);
  console.log('  Built /index.html');

  // Build series pages
  const { groups } = groupBySeries(posts);
  const seriesDir = path.join(DIST_DIR, 'series');
  fs.mkdirSync(seriesDir, { recursive: true });
  for (const [slug, series] of Object.entries(groups)) {
    const html = buildSeriesPage(series, layoutTemplate);
    fs.writeFileSync(path.join(seriesDir, `${slug}.html`), html);
    console.log(`  Built /series/${slug}.html`);
  }

  // Build tag pages
  const tagMap = groupByTag(posts);
  const tagsDir = path.join(DIST_DIR, 'tags');
  fs.mkdirSync(tagsDir, { recursive: true });
  for (const [tag, tagPosts] of Object.entries(tagMap)) {
    const tagSlug = sanitizeTagSlug(tag);
    const html = buildTagPage(tag, tagSlug, tagPosts, layoutTemplate);
    fs.writeFileSync(path.join(tagsDir, `${tagSlug}.html`), html);
  }
  console.log(`  Built ${Object.keys(tagMap).length} tag pages`);

  // Copy assets
  copyDir(path.join(SRC_DIR, 'assets'), path.join(DIST_DIR, 'assets'));
  console.log('  Copied assets');

  // Copy CNAME for custom domain
  fs.writeFileSync(path.join(DIST_DIR, 'CNAME'), 'blog.jyotiprakash.org');

  // Create .nojekyll for GitHub Pages
  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');

  // Create 404 page
  const notFoundBody = `
    <div class="error-page">
      <h1>404</h1>
      <p>Page not found</p>
      <a href="/">Go home</a>
    </div>
  `;
  const notFoundHtml = render(layoutTemplate, {
    title: '404 - Not Found',
    description: 'Page not found',
    ogImage: '',
    canonical: '/404',
    body: notFoundBody,
    bodyClass: 'error-page',
  });
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml);

  console.log(`\n✓ Build complete! Output in dist/`);
  console.log(`  ${posts.length} posts, ${Object.keys(groups).length} series, ${Object.keys(tagMap).length} tags`);
}

main();
