import http from "node:http";
http.createServer((req, res) => {
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify([{ name: "Rye", price: 4 }, { name: "Baguette", price: 2 }]));
}).listen(process.env.PORT || 3000, "0.0.0.0");
