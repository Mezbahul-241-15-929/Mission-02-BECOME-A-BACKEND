import app from "./app.ts";
import config from "./config/index.ts";
import { initDB } from "./db/index.ts";

const main = async () => {
  initDB();
  app.listen(config.port, () => {
    console.log(`Server running at http://localhost:${config.port}`);
  });
};

main();
