import "dotenv/config";
import dbPool from "./db";

async function initDb() {
  await dbPool.query(`
    CREATE TABLE IF NOT EXISTS queue_entries (
      id SERIAL PRIMARY KEY,
      user_id VARCHAR(50) NOT NULL,
      service_id VARCHAR(50) NOT NULL,
      priority_score NUMERIC NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  console.log("✅ queue_entries table created");
  process.exit(0);
}

initDb().catch((err) => {
  console.error("❌ DB init failed:", err);
  process.exit(1);
});
