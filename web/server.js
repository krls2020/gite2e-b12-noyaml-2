import http from "node:http";
http.createServer(async (req, res) => {
  res.setHeader("content-type", "text/html; charset=utf-8");
  try {
    const menu = await (await fetch(process.env.API_URL)).json();
    res.end(
      "<!doctype html><title>Bakery menu</title><h1>Bakery menu</h1><ul>" +
        menu.map((m) => "<li>" + m.name + " " + m.price + "</li>").join("") +
        '</ul><p id="visits">Counting visits</p><script>fetch(' +
        JSON.stringify(process.env.COUNTER_URL + "/visit") +
        ').then((r) => r.json()).then((c) => { document.getElementById("visits").textContent = "Visits: " + c.visits; })</script>',
    );
  } catch (error) {
    res.statusCode = 502;
    res.end("<h1>The menu cannot be read</h1>");
  }
}).listen(process.env.PORT || 3000, "0.0.0.0");
