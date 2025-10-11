const { db } = require("../../conf");
const { DataTypes } = require("sequelize");
const { photoProductPath } = require("../../utils/files-path");
const Transactions = require("./transactions.models");

const Products = db.define(
  "products",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    photo_url: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: `${photoProductPath}/default.png`,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
  },
  {
    tableName: "products",
    freezeTableName: true,
    timestamps: true,
    indexes: [{ unique: true, fields: ["id"] }, { fields: ["name"] }],
  },
);

Products.hasMany(Transactions, {
  foreignKey: "product_id",
  onDelete: "CASCADE",
});

module.exports = Products;
