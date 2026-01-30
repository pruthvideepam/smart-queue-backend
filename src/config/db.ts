import { Pool } from "pg";

const pool = new Pool({
  ssl: {
    rejectUnauthorized: false,
  },
});

pool.on("connect", () => {
  console.log("🗄️ Connected to Neon PostgreSQL");
});

export default pool;
