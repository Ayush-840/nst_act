const EventEmitter = require('events');
const fs = require('fs')

function createLogger(file) {
  // your code here...
  const logger = new EventEmitter();
    logger.on('info', function(message) {
        fs.appendFileSync(file, '[INFO] ' + message + '\n');
    });
    logger.on('warn', function(message) {
        fs.appendFileSync(file, '[WARN] ' + message + '\n');
    });
    logger.on('error', function(message) {
        fs.appendFileSync(file, '[ERROR] ' + message + '\n');
    });
    return logger;
}
module.exports = createLogger;