const path = require('path');

function splitFile(filePath) {
    const result = path.parse(filePath);

    return {
        name: result.name,
        ext: result.ext
    };
}

function joinFile(parts) {
    return path.format({
        name: parts.name,
        ext: parts.ext
    });
}

module.exports = {
    splitFile,
    joinFile
};