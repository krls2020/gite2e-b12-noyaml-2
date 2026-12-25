import http from "node:http";
import { createClient } from "redis";

// The count lives in Valkey, so it survives updates and every copy of the counter shares it.
const store = createClient({ url: process.env.REDIS_URL, disableOfflineQueue: true });
store.on("error", (error) => console.error("Valkey:", error.message));
await store.connect();

http.createServer(async (req, res) => {
  res.setHeader("content-type", "application/json");
  res.setHeader("access-control-allow-origin", "*");
  try {
    const visits = req.url === "/visit" ? await store.incr("visits") : Number(await store.get("visits"));
    res.end(JSON.stringify({ visits }));
  } catch (error) {
    console.error("The visits cannot be counted:", error.message);
    res.statusCode = 503;
    res.end(JSON.stringify({ error: "The visits cannot be counted" }));
  }
}).listen(process.env.PORT || 3000, "0.0.0.0");
