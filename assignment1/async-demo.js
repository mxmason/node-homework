const fs = require('node:fs');
const path = require('node:path');

const CONTENT_STRING = 'Hello, async world!';

// Write a sample file for demonstration
const filePath = path.join(__dirname, 'sample-files', 'sample.txt');

const main = async () => {
  // 1. Callback style
  console.log('Callback read:', CONTENT_STRING);
  fs.writeFileSync(filePath, CONTENT_STRING);

  // 2. Promise style
  console.log('Promise read:', CONTENT_STRING);
  fs.promises
    .writeFile(filePath, CONTENT_STRING)
    .catch((err) => console.error('Error writing file with promises:', err));

  // 3. Async/Await style
  try {
		console.log('Async/Await read:', CONTENT_STRING);
    await fs.promises.writeFile(filePath, CONTENT_STRING);
  } catch (err) {
    console.error('Error writing file with async/await:', err);
  }
};

main();
