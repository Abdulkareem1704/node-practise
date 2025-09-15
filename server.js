import http from 'http';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs/promises';

const PORT = 8000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async (req, res) => {
  try {
    let filePath;

    if (req.url === "/") {
      filePath = path.join(__dirname, "public", "home.html");
    } else if (req.url === "/about") {
      filePath = path.join(__dirname, "public", "about.html");
    } else if (req.url === "/favicon.ico") {
      // Ignore favicon requests silently
      res.writeHead(204);
      res.end();
      return;
    } else {
      // All other paths → 404 page
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end("<h1>404 Not Found</h1>");
      return;
    }

    // Serve the file
    const data = await fs.readFile(filePath);
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);

  } catch (err) {
    console.error("Server error:", err.message);
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Internal Server Error");
  }
});

server.listen(PORT, () => {
  console.log(`server listening to the port ${PORT}`);
});
