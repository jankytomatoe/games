import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf8');

const featuredHtml = html.split('<div id="featuredZones"')[1].split('</details>')[0];
const allHtml = html.split('<div id="container"')[1].split('</details>')[0];

function extractZones(htmlBlock) {
  const zoneRegex = /<a class="zone-item" href="([^"]+)"[^>]*><img data-src="([^"]+)"[^>]*><button>([^<]+)<\/button><\/a>/g;
  const zones = [];
  let match;
  while ((match = zoneRegex.exec(htmlBlock)) !== null) {
    if (!zones.find(z => z.href === match[1])) {
      zones.push({
        href: match[1],
        image: match[2],
        title: match[3]
      });
    }
  }
  return zones;
}

const featuredZones = extractZones(featuredHtml);
const allZones = extractZones(allHtml);

fs.writeFileSync('src/data.json', JSON.stringify({ featured: featuredZones, all: allZones }, null, 2));
console.log(`Extracted ${featuredZones.length} featured and ${allZones.length} all zones.`);
