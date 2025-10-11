const { TransactionModels, ProductModels } = require("../models");
const { v4: uuidv4 } = require("uuid");
const generateExtId = require("../../utils/generate-extId");

const ProductsSeeders = [
  {
    id: uuidv4(),
    name: "Baju Sprungky",
    description: "Baju sprungky untuk anak-anak.",
    category: "fashion",
    stock: 100,
    price: 70000,
  },
  {
    id: uuidv4(),
    name: "Sepatu Runner",
    description: "Sepatu olahraga ringan dan nyaman.",
    category: "fashion",
    stock: 50,
    price: 150000,
  },
  {
    id: uuidv4(),
    name: "Topi Gaul",
    description: "Topi trendi untuk anak muda.",
    category: "aksesoris",
    stock: 80,
    price: 50000,
  },
  {
    id: uuidv4(),
    name: "Tas Slempang Keren",
    description: "Tas kecil praktis untuk kegiatan sehari-hari.",
    category: "aksesoris",
    stock: 60,
    price: 120000,
  },
  {
    id: uuidv4(),
    name: "Jaket Windbreaker",
    description: "Jaket ringan dan tahan angin.",
    category: "fashion",
    stock: 40,
    price: 250000,
  },
  {
    id: uuidv4(),
    name: "Celana Jeans Slim Fit",
    description: "Celana jeans nyaman untuk pria dan wanita.",
    category: "fashion",
    stock: 70,
    price: 200000,
  },
  {
    id: uuidv4(),
    name: "Kacamata Stylish",
    description: "Kacamata trendi cocok untuk outfit kasual.",
    category: "aksesoris",
    stock: 90,
    price: 80000,
  },
  {
    id: uuidv4(),
    name: "Kaos Polos Premium",
    description: "Kaos polos berbahan katun lembut.",
    category: "fashion",
    stock: 200,
    price: 60000,
  },
  {
    id: uuidv4(),
    name: "Jam Tangan Klasik",
    description: "Jam tangan analog elegan untuk tampilan formal.",
    category: "aksesoris",
    stock: 30,
    price: 300000,
  },
  {
    id: uuidv4(),
    name: "Sweater Rajut",
    description: "Sweater hangat dan nyaman untuk cuaca dingin.",
    category: "fashion",
    stock: 45,
    price: 180000,
  },
];

const TransactionsSeeders = [
  {
    id: uuidv4(),
    product_id: ProductsSeeders[0].id,
    external_id: generateExtId(),
    amount: 140000,
    status: "PENDING",
    buyer_email: "daffasatria@gmail.com",
  },
  {
    id: uuidv4(),
    product_id: ProductsSeeders[1].id,
    external_id: generateExtId(),
    amount: 150000,
    status: "PAID",
    buyer_email: "user1@example.com",
  },
  {
    id: uuidv4(),
    product_id: ProductsSeeders[2].id,
    external_id: generateExtId(),
    amount: 50000,
    status: "EXPIRED",
    buyer_email: "user2@example.com",
  },
];

const seedData = async () => {
  try {
    const products = await ProductModels.bulkCreate(ProductsSeeders);
    const transactions =
      await TransactionModels.bulkCreate(TransactionsSeeders);

    const response = {
      status: "success",
      message: "Seeding data successfully",
      summary: {
        products: products.length,
        transactions: transactions.length,
      },
      timestamp: new Date().toISOString(),
    };

    console.log("\n✅ Seed Data Result\n");
    console.table(response);
  } catch (error) {
    const response = {
      status: "error",
      message: "Failed to seed data",
      error: error.message,
      timestamp: new Date().toISOString(),
    };

    console.error("\n❌ Error Seeding Data\n");
    console.table(response);
    process.exit(1);
  }
};

module.exports = seedData;
