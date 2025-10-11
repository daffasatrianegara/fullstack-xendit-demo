const SeederData = require("../db/seeders");

const seedDB = async () => {
  await SeederData();
};

seedDB();
