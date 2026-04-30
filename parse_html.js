import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf8');

// Extract zones
const zoneRegex = /<a class="zone-item" href="([^"]+)"[^>]*><img data-src="([^"]+)"[^>]*><button>([^<]+)<\/button><\/a>/g;
const zones = [];
let match;
while ((match = zoneRegex.exec(html)) !== null) {
  if (!zones.find(z => z.href === match[1])) {
    zones.push({
      href: match[1],
      image: match[2],
      title: match[3]
    });
  }
}

fs.writeFileSync('src/zones.json', JSON.stringify(zones, null, 2));
console.log(`Extracted ${zones.length} zones.`);
