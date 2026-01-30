import express from "express";
import cors from "cors";
import { addToQueue, serveNext, getQueue, getHistory } from "./modules/queue/queue.service";
import sql from "./config/neon";




const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    service: "Smart Queue API",
  });
});

// Add to queue
app.post("/queue/add", async (req, res) => {
  try {
    const {
      userId,
      serviceId,
      userPriority,
      waitingMinutes,
      delayCount,
    } = req.body;

    // Basic validation
    if (!userId || !serviceId) {
      return res.status(400).json({
        error: "userId and serviceId are required",
      });
    }

    const priorityScore = await addToQueue(
      userId,
      serviceId,
      userPriority,
      waitingMinutes,
      delayCount
    );

    res.json({ priorityScore });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Serve next user
app.get("/queue/serve", async (req, res) => {
  try {
    const { serviceId } = req.query;

    if (!serviceId) {
      return res.status(400).json({
        error: "serviceId query param is required",
      });
    }

    const next = await serveNext(serviceId as string);


    if (!next) {
      return res.json({ message: "No users in queue" });
    }

    res.json(next);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Root
app.get("/", (_req, res) => {
  res.json({
    status: "OK",
    service: "Smart Queue System API",
  });
});

app.get("/metrics/queue-size", async (req, res) => {
  const { serviceId } = req.query;

  const result = await sql`
    SELECT COUNT(*) FROM queue_entries WHERE service_id = ${serviceId}
  `;

  res.json({ queueSize: Number(result[0].count) });
});

app.get("/queue/list", async (req, res) => {
  const serviceId = String(req.query.serviceId);
  const queue = await getQueue(serviceId);
  res.json(queue);
});


app.get("/queue/history", async (req, res) => {
  const serviceId = String(req.query.serviceId);
  const history = await getHistory(serviceId);
  res.json(history);
});


export default app;

