const { db } = require("../../conf");
const { DataTypes } = require("sequelize");

const Transactions = db.define(
  "transactions",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    product_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    external_id: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    invoice_id: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "-",
    },
    amount: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "PAID", "EXPIRED", "FAILED"),
      defaultValue: "PENDING",
    },
    buyer_email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "transactions",
    freezeTableName: true,
    timestamps: true,
    indexes: [{ unique: true, fields: ["id"] }],
    indexes: [{ fields: ["invoice_id"] }],
  },
);

module.exports = Transactions;
