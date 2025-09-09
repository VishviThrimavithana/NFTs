const fs = require("fs");
const path = require("path");

const folderPath = path.join(__dirname, "../metadata");

// Get all file numbers that exist
const files = fs.readdirSync(folderPath)
  .filter(file => path.extname(file) === ".json")
  .map(file => parseInt(path.basename(file, ".json"), 10))
  .filter(num => !isNaN(num))
  .sort((a, b) => a - b);

// Expected range: 1 to 10000
let missing = [];
for (let i = 1; i <= 10000; i++) {
  if (!files.includes(i)) {
    missing.push(i);
  }
}

if (missing.length === 0) {
  console.log("🎉 No missing files. You have all 1.json to 10000.json");
} else {
  console.log("⚠️ Missing file numbers:", missing);
}
