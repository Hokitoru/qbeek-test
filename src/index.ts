import "@dotenvx/dotenvx/config";
import express from "express";
import { router } from "./api/app.routes";
import { config } from "./infra/config";
import "reflect-metadata";
import { errorHandler } from "./api/middlewares/error-handler";
import { database } from "./infra/db";

const port = config.webServer.port;
const app = express();

app.use(express.json());

app.use("/", router);

app.use(errorHandler);

database
  .initialize()
  .then(() => {
    console.log("Database connected");

    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Database connection error:", error);

    process.exit(1);
  });

//TODO Проверить коллекцию
