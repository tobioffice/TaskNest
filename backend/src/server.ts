import { config } from "./config/config.js";
import connectDB from "./config/db.js";
import app from "./app.js";

const { port, mongoURI } = config;

const startServer = async () => {
  await connectDB(mongoURI as string);

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

startServer();
