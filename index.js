const http = require("http");

const PORT = 3000;

const todos = [
  { id: 1, title: "Learn Node.js", completed: false },
  { id: 2, title: "Build a REST API", completed: false },
  { id: 3, title: "Deploy to Heroku", completed: false },
];

const server = http.createServer((req, res) => {
  const { url, method } = req;

  if (method === "GET" && url === "/api/todos") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(todos));
  } else if (method === "POST" && url === "/api/todos") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const { title } = JSON.parse(body);
      const newTodo = {
        id: todos.length + 1,
        title,
        completed: false,
      };
      todos.push(newTodo);
      res.end(JSON.stringify(newTodo));
      return;
    });
  } else if (method === "DELETE" && url.startsWith("/api/todos/")) {
    const id = parseInt(url.split("/")[3]);
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ error: "Todo not found" }));
    }
    todos.splice(index, 1);
    return res.end(JSON.stringify({ message: `Todo ${id} deleted` }));
  } else if (url.startsWith("/api")) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Welcome to the Todo API" }));
  } else if (method === "GET" && url === "/") {
    res.setHeader("Content-Type", "text/html");
    return res.end(`
        <html>
        <body>
            <h1>Todo API</h1>
            <p>Endpoints:</p>
            <ul>
                <li>GET /api/todos</li>
                <li>POST /api/todos</li>
                <li>DELETE /api/todos/:id</li>
            </ul>
        </body>
        </html>
    `);
  } else {
    console.log("Unhandled request:", method, url);
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
