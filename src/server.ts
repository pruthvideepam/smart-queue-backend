import "./config/env";
import app from "./app";

const PORT = process.env.PORT || 4000;

console.log("🚨 server.ts file is executing");

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
