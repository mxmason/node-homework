const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const sampleFilesDir = path.join(__dirname, 'sample-files');
if (!fs.existsSync(sampleFilesDir)) {
  fs.mkdirSync(sampleFilesDir, { recursive: true });
}

const main = async () => {
  // OS module
  console.log(`Platform: ${os.platform()}`);
  console.log(`CPU: ${os.cpus()[0].model}`);
  console.log(`Total Memory: ${os.totalmem()}`);

  const demoTextFilePath = path.join(sampleFilesDir, 'demo.txt');
  // Path module
  console.log('Joined path:', demoTextFilePath);

  // fs.promises API
  await fs.promises.writeFile(demoTextFilePath, 'Hello from fs.promises!');
	console.log('fs.promises read:', await fs.promises.readFile(demoTextFilePath, 'utf8'));

  // Streams for large files- log first 40 chars of each chunk
  // 1. Create a large file for demonstration
  const largeFilePath = path.join(sampleFilesDir, 'largefile.txt');
  if (!fs.existsSync(largeFilePath)) {
    const largeContent = 'A'.repeat(10 * 1024); // Lots of 'A'
    fs.writeFileSync(largeFilePath, largeContent);
  }

	// 2. Read the large file using streams
	const readStream = fs.createReadStream(largeFilePath, { encoding: 'utf8' });
	readStream.on('data', (chunk) => {
		console.log('Read chunk:', chunk.slice(0, 40)); // Log first 40 chars of each chunk
	});
	readStream.on('end', () => {
		console.log('Finished reading large file with streams');
	});
};

main();
