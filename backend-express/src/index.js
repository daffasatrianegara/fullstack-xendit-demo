const app = require("./server");
const { db, baseUrl } = require("./conf");

const startServer = async () => {
  try {
    await db.authenticate();
    console.log("Database connected successfully");

    app.listen(port, () => {
      console.log(`Server running at ${baseUrl}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database:", error.message);
    process.exit(1);
  }
};

startServer();
