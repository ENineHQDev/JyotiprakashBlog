const fs = require('fs');
const matter = require('gray-matter');
const path = require('path');
const dir = 'src/posts';
const results = [];
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.md'))) {
  const raw = fs.readFileSync(path.join(dir, f), 'utf-8');
  const {data, content} = matter(raw);
  const imgs = (content.match(/!\[([^\]]*)\]\(([^)]+)\)/g) || []);
  const coverLocal = data.coverImage && data.coverImage.startsWith('assets/');
  const inlineLocal = imgs.filter(m => m.includes('/assets/images/'));
  const inlineRemote = imgs.filter(m => m.indexOf('/assets/images/') === -1);
  if (imgs.length > 0 || coverLocal) {
    results.push({
      slug: data.slug,
      title: data.title,
      cover: coverLocal ? 'local' : (data.coverImage ? 'remote' : 'none'),
      localImgs: inlineLocal.length,
      remoteImgs: inlineRemote.length,
      totalImgs: imgs.length
    });
  }
}
results.sort((a,b) => b.totalImgs - a.totalImgs);
console.log('Posts with images: ' + results.length + '\n');
for (const r of results) {
  console.log(r.slug + ' | ' + r.totalImgs + ' imgs (local:' + r.localImgs + ' remote:' + r.remoteImgs + ') cover:' + r.cover + ' | ' + r.title);
}
