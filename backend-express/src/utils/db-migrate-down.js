const { ProductModels, TransactionModels } = require("../db/models");

const migrateDown = async () => {
  await TransactionModels.drop();
  await ProductModels.drop();
};

migrateDown();
