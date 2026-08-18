const https = require('https');
const fs = require('fs');
const path = require('path');

const urls = {
  'samu': 'https://www.instagram.com/samu_microgreens/',
  'ben': 'https://www.instagram.com/benmotorzone/',
  'moni': 'https://www.instagram.com/moni.unfilteredthoughts/'
};

const outputDir = 'c:/Users/sugan/Downloads/Portfolio RE/Portfolio RE/rajesh-portfolio/public/assets';

Object.entries(urls).forEach(([name, url]) => {
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const match = data.match(/<meta property="og:image" content="([^"]+)"/);
      if (match && match[1]) {
        let imgUrl = match[1].replace(/&amp;/g, '&');
        console.log(`Found image for ${name}: ${imgUrl}`);
        https.get(imgUrl, (imgRes) => {
          const file = fs.createWriteStream(path.join(outputDir, `${name}-icon.jpg`));
          imgRes.pipe(file);
          file.on('finish', () => {
            console.log(`Successfully saved ${name}-icon.jpg`);
            file.close();
          });
        }).on('error', err => console.error(`Error downloading image for ${name}:`, err.message));
      } else {
        console.log(`Failed to find og:image for ${name}`);
      }
    });
  }).on('error', err => console.error(`Error fetching page for ${name}:`, err.message));
});
