import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import https from "https";

async function startServer() {
  const app = express();
  const PORT = 3000;
  const BACKEND_URL = "https://127.0.0.1:7119/api/Admin";

  const httpsAgent = new https.Agent({
    rejectUnauthorized: false
  });

  app.use(express.json());

  // Proxy API Routes to Backend
  app.all("/api/*", async (req, res) => {
    const endpoint = (req.params as Record<string, string>)[0];
    const url = `${BACKEND_URL}/${endpoint}`;
    
    try {
      console.log(`[Proxy] ${req.method} ${url}`);
      const response = await axios({
        method: req.method,
        url: url,
        data: req.method !== 'GET' && req.method !== 'HEAD' ? req.body : undefined,
        httpsAgent,
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      res.status(response.status).json(response.data);
    } catch (error: any) {
      if (error.response) {
        // Backend returned a non-2xx status
        console.error(`[Proxy] Backend error [${error.response.status}]:`, error.response.data);
        res.status(error.response.status).json(error.response.data);
      } else if (error.request) {
        // Request was made but no response received
        console.error(`[Proxy] No response from backend [${url}]:`, error.message);
        res.status(502).json({ error: "No response from backend", details: error.message });
      } else {
        // Something happened in setting up the request
        console.error(`[Proxy] Request setup error:`, error.message);
        res.status(500).json({ error: "Proxy request failed", details: error.message });
      }
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Admin Portal running on http://localhost:${PORT}`);
    console.log(`Proxying API requests to ${BACKEND_URL}`);
  });
}

startServer();
