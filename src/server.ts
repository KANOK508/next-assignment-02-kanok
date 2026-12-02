import app from "./app.js";
import { initDB } from "./config/db.js";
import { env } from "./config/env.js";

if (!process.env.VERCEL) {
  initDB()
    .then(() => {
      app.listen(env.port, () => {
        console.log(`EventHive API running on http://localhost:${env.port}`);
      });
    })
    .catch((error: unknown) => {
      console.error("Failed to start the server:", error);
      process.exit(1);
    });
}

export default app;
