const fs = require("fs");
const path = require("path");

const folderPath = path.join(__dirname, "../metadata");

fs.readdirSync(folderPath).forEach(file => {
  if (path.extname(file) === ".json") {
    const filePath = path.join(folderPath, file);
    const rawData = fs.readFileSync(filePath);
    let metadata = JSON.parse(rawData);

    // Get number from "image": "9997.png"
    const imageFile = metadata.image;
    const imageNum = parseInt(path.basename(imageFile, ".png"), 10);

    // Decide trait_type based on ranges
    let traitName;
    if (imageNum >= 1 && imageNum <= 50) traitName = "Eternal Catastrophe";
    else if (imageNum >= 51 && imageNum <= 250) traitName = "Mythic Mayhem";
    else if (imageNum >= 251 && imageNum <= 1000) traitName = "Legend of the Lame";
    else if (imageNum >= 1001 && imageNum <= 3000) traitName = "Chaos Class";
    else if (imageNum >= 3001 && imageNum <= 10000) traitName = "Epic Fail";

    // Calculate value = 10000 - imageNum
    const replacementValue = (10000 - imageNum).toString();

    // Remove any existing special attributes first
    metadata.attributes = metadata.attributes.filter(attr =>
      !["Eternal Catastrophe", "Mythic Mayhem", "Legend of the Lame", "Chaos Class", "Epic Fail"].includes(attr.trait_type)
    );

    // Add the correct one
    metadata.attributes.push({
      trait_type: traitName,
      value: replacementValue
    });

    fs.writeFileSync(filePath, JSON.stringify(metadata, null, 2));
    console.log(`✅ Updated ${file} → ${traitName}: ${replacementValue}`);
  }
});
