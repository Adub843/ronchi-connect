// Points a build at a different server by rewriting brand/brand.json in place.
// Used by the Build workflow's "server_url" and "website_url" inputs; can also be run by hand:
//   SERVER_URL=ws://192.168.1.230:8080/ws WEBSITE_URL=http://192.168.1.230:8080 node scripts/set-server-url.js
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'brand', 'brand.json');
const brand = JSON.parse(fs.readFileSync(file, 'utf8'));
const { SERVER_URL, WEBSITE_URL } = process.env;

if (SERVER_URL) {
  if (!/^wss?:\/\/[^\s]+$/.test(SERVER_URL)) throw new Error('SERVER_URL must start with ws:// or wss://');
  brand.serverUrl = SERVER_URL;
}
if (WEBSITE_URL) {
  if (!/^https?:\/\/[^\s]+$/.test(WEBSITE_URL)) throw new Error('WEBSITE_URL must start with http:// or https://');
  brand.websiteUrl = WEBSITE_URL;
}

fs.writeFileSync(file, JSON.stringify(brand, null, 2) + '\n');
console.log('brand.json now points at', brand.serverUrl, 'and', brand.websiteUrl);
