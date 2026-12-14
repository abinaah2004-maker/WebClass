const http = require("node:http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Welcome to my Node server" }));
    return;
  }
  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }
  if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ author: "Abinash Lamichhane", course: "Computer Engineering" }));
    return;
  }
  res.writeHead(404);
  res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(3000, () => console.log("Server ready at http://localhost:3000"));
