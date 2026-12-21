import app from "./app.ts";
import { connectDB } from "./config/db.ts";

const port = Number(process.env.PORT ?? 5000);

async function startServer() {
  await connectDB();

  app.listen(port, () => {
    console.log(`API server listening on port ${port}`);
  });
}

startServer().catch(() => {
  console.error("API server failed to start because a required service is unavailable.");
  process.exitCode = 1;
});
