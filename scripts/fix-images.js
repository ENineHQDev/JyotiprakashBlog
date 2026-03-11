#!/usr/bin/env node
/**
 * Fixes Hashnode's "align=center" artifacts in image filenames and markdown.
 * Hashnode embeds images like: ![](url.png align="center")
 * which gets URL-encoded into filenames and markdown references.
 */

const fs = require('fs');
const path = require('path');

const IMAGES_DIR = path.join(__dirname, '..', 'src', 'assets', 'images');
const POSTS_DIR = path.join(__dirname, '..', 'src', 'posts');

// Pattern: anything after .ext that looks like align="..." or other hashnode attrs
const JUNK_SUFFIX = /%20align=%22[^%"]*%22/g;
const JUNK_SUFFIX_DECODED = / align="[^"]*"/g;

// Fix image filenames
let renamedFiles = 0;
if (fs.existsSync(IMAGES_DIR)) {
  for (const postDir of fs.readdirSync(IMAGES_DIR)) {
    const dirPath = path.join(IMAGES_DIR, postDir);
    if (!fs.statSync(dirPath).isDirectory()) continue;

    for (const file of fs.readdirSync(dirPath)) {
      const cleanName = file
        .replace(JUNK_SUFFIX, '')
        .replace(JUNK_SUFFIX_DECODED, '');
      if (cleanName !== file) {
        const oldPath = path.join(dirPath, file);
        const newPath = path.join(dirPath, cleanName);
        fs.renameSync(oldPath, newPath);
        renamedFiles++;
      }
    }
  }
}
console.log(`Renamed ${renamedFiles} image files`);

// Fix markdown references in posts
let fixedPosts = 0;
for (const file of fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'))) {
  const filePath = path.join(POSTS_DIR, file);
  const content = fs.readFileSync(filePath, 'utf-8');
  const fixed = content
    .replace(JUNK_SUFFIX, '')
    .replace(JUNK_SUFFIX_DECODED, '');
  if (fixed !== content) {
    fs.writeFileSync(filePath, fixed);
    fixedPosts++;
  }
}
console.log(`Fixed ${fixedPosts} markdown files`);
