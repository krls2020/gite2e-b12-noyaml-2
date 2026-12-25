import http from "node:http";
let visits = 0;
http.createServer((req, res) => {
  res.setHeader("content-type", "application/json");
  res.setHeader("access-control-allow-origin", "*");
  if (req.url === "/visit") visits += 1;
  res.end(JSON.stringify({ visits }));
}).listen(process.env.PORT || 3000, "0.0.0.0");
