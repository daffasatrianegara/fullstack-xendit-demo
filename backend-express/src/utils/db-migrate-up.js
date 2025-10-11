const { ProductModels, TransactionModels } = require("../db/models");

const migrateUp = async () => {
  await ProductModels.sync({ force: true });
  await TransactionModels.sync({ force: true });
};

migrateUp();
