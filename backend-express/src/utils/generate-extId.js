const { v4: uuidv4 } = require("uuid");

const generateExtId = () => {
  return `trx-${Date.now()}-${uuidv4()}`;
};

module.exports = generateExtId;
