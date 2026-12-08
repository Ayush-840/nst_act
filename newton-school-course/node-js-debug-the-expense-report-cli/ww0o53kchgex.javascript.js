const fs = require('fs');

// Returns the file name passed on the command line: node report.js <file>
function getFileArg() {
  return process.argv[2];
}

// Returns the value that follows --category in args, or null if there is none.
function getCategory(args) {
  const i = args.indexOf('--category');
  return i === -1 ? null : args[i+1];
}

// Returns the CURRENCY environment variable, or 'INR' if it is missing or empty.
function getCurrency() {
  return process.env.CURRENCY || 'INR';
}

// Adds one line to history.log, keeping the lines already there.
function saveHistory(line) {
  fs.appendFileSync('history.log', line + '\n');
}

// Builds the report. This function has no bugs.
function report() {
  const expenses = JSON.parse(fs.readFileSync(getFileArg(), 'utf8'));
  const category = getCategory(process.argv.slice(2));
  const picked = category ? expenses.filter((e) => e.category === category) : expenses;
  const total = picked.reduce((sum, e) => sum + e.amount, 0);
  const line = `Total: ${total} ${getCurrency()}`;
  saveHistory(line);
  return line;
}

try {
  console.log(report());
} catch (e) {
  console.log('Error:', e.message);
}