import fs from 'fs';

async function run() {
  const data = JSON.parse(fs.readFileSync('src/data.json', 'utf8'));

  async function fetchGameIframe(url) {
    if (url.startsWith('http')) return url;
    
    try {
      const res = await fetch(`https://genizymath.github.io${url}`);
      const text = await res.text();
      // look for: const url = "/iframe/166.html";
      const match = text.match(/const url = "([^"]+)";/);
      if (match) {
        return `https://genizymath.github.io${match[1]}`;
      }
      return `https://genizymath.github.io${url}`;
    } catch(e) {
      console.log('Error fetching ' + url, e.message);
      return `https://genizymath.github.io${url}`;
    }
  }

  const all = [...data.featured, ...data.all];
  const uniqueUrls = new Set();
  const queue = [];
  
  for (const item of all) {
    if (!uniqueUrls.has(item.href)) {
      uniqueUrls.add(item.href);
      queue.push(item);
    }
  }

  console.log(`Fetching true urls for ${queue.length} games...`);
  
  const map = {};
  
  // fetch in chunks of 50
  for (let i = 0; i < queue.length; i += 50) {
    const chunk = queue.slice(i, i + 50);
    console.log(`Processing chunk ${i} to ${i + chunk.length}`);
    await Promise.all(chunk.map(async (item) => {
      map[item.href] = await fetchGameIframe(item.href);
    }));
  }

  // update the objects
  for (const item of data.featured) {
    item.trueIframe = map[item.href] || item.href;
  }
  for (const item of data.all) {
    item.trueIframe = map[item.href] || item.href;
  }

  fs.writeFileSync('src/data_v2.json', JSON.stringify(data, null, 2));
  console.log('Done!');
}

run();
