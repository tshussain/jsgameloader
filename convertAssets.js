const fs = require('fs');
const path = require('path');
const mime = require('mime-types');

// Load source config from config/assets.json
const assetsConfig = JSON.parse(fs.readFileSync('./config/assets.json', 'utf8'));
const output = {};

const processAssets = (category) => {
  if (!assetsConfig[category]) return;

  assetsConfig[category].forEach(asset => {
    // Read from paths like ./assets/images/background.jpg
    const filePath = asset.path;
    
    try {
      // 1. Read file into Buffer
      const fileBuffer = fs.readFileSync(filePath);
      
      // 2. Convert to Base64 (Node.js does this as a single continuous line)
      const base64String = fileBuffer.toString('base64');
      
      // 3. Detect MIME type
      const mimeType = mime.lookup(filePath) || 'application/octet-stream';

      // 4. Use filename as the key (e.g., "door.wav")
      const key = path.basename(filePath);

      output[key] = {
        mime: mimeType,
        base64: base64String
      };
      
      console.log(`Processed: ${key}`);
    } catch (err) {
      console.error(`Skipping ${filePath}: ${err.message}`);
    }
  });
};

// Flatten all categories from your JSON
['images', 'fonts', 'sounds'].forEach(processAssets);

// Save to a single file
fs.writeFileSync('./bundled_assets.json', JSON.stringify(output, null, 2));
console.log('\nDone! Check bundled_assets.json');
