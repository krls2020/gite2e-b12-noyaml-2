import http from "node:http";
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end("<!doctype html><title>Plain Bakery</title><h1>Plain Bakery</h1><p>Fresh bread every morning.</p>");
}).listen(port, "0.0.0.0", () => console.log("listening on " + port));
