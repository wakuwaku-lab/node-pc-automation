const robot = require('robotjs');

console.log('=== Node.js PC Automation Demo ===');
console.log('Starting automation script...\n');

try {
  const screenSize = robot.getScreenSize();
  console.log(`Screen size: ${screenSize.width}x${screenSize.height}`);

  const centerX = Math.floor(screenSize.width / 2);
  const centerY = Math.floor(screenSize.height / 2);
  console.log(`Moving mouse to center: (${centerX}, ${centerY})`);

  robot.moveMouse(centerX, centerY);

  console.log('Performing mouse click...');
  robot.mouseClick();

  console.log('Typing "Hello, World!"...');
  robot.typeString('Hello, World!');

  console.log('\nAutomation completed successfully!');
} catch (error) {
  console.error('\nError: PC automation libraries require direct hardware access.');
  console.error('This script must run on the host system, not in a Docker container.');
  console.error(`Details: ${error.message}`);
  console.log('\nTo run on host system:');
  console.log('  npm install');
  console.log('  node src/index.js');
}
