const fs = require('fs');
const matter = require('gray-matter');
const path = require('path');
const dir = 'src/posts';
const posts = fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => {
  const {data} = matter(fs.readFileSync(path.join(dir, f), 'utf-8'));
  return {slug: data.slug, title: data.title, tags: data.tags || [], series: data.series || null, date: data.date};
});

const cats = {c: [], java: [], ml: [], arch: [], os: [], dsa: [], other: []};
for (const p of posts) {
  const t = (p.tags || []).map(x => x.toLowerCase());
  const title = p.title.toLowerCase();
  const isC = p.series === 'C Programming' || t.some(x => ['c','c-programming','c programming','pointers','gcc'].includes(x));
  const isJava = t.some(x => ['java','spring','springboot','jdbc','swing','jvm'].includes(x)) || title.includes('java');
  const isML = t.some(x => ['machine-learning','machine learning','deep-learning','neural-network','neural-networks','numpy','pandas','data-science','supervised-learning','unsupervised-learning','regression','classification','svm','cnn','rnn','naive-bayes','decision-tree'].includes(x));
  const isArch = t.some(x => ['computer-architecture','computer-organization','computer organization and architecture','mips','pipelining','cache','isa','parallelism','verilog','cpu','datapath'].includes(x));
  const isOS = t.some(x => ['operating-system','operating-systems','os','deadlock','synchronization','process','scheduling','threads','semaphore','mutex','linux','shell'].includes(x));
  const isDSA = t.some(x => ['data-structures','algorithms','sorting','searching','linked-list','stack','queue','tree','graph','hashing','dsa','arrays'].includes(x));

  if (isJava) cats.java.push(p);
  else if (isC) cats.c.push(p);
  else if (isML) cats.ml.push(p);
  else if (isArch) cats.arch.push(p);
  else if (isOS) cats.os.push(p);
  else if (isDSA) cats.dsa.push(p);
  else cats.other.push(p);
}

for (const [k, v] of Object.entries(cats)) {
  console.log('=== ' + k.toUpperCase() + ' (' + v.length + ') ===');
  v.forEach(p => console.log('  ' + p.slug + ' | ' + p.title));
  console.log('');
}
