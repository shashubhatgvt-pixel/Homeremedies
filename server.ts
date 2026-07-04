import express from "express";
import path from "path";
import fs from "fs/promises";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

app.use(express.json());

// Helper to read data files
async function readDataFile(filename: string): Promise<any> {
  const filePath = path.join(process.cwd(), "data", filename);
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
}

// Helper to write data files
async function writeDataFile(filename: string, data: any): Promise<boolean> {
  const filePath = path.join(process.cwd(), "data", filename);
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    return false;
  }
}

// API Routes
app.get("/api/remedies", async (req, res) => {
  const data = await readDataFile("remedies.json");
  res.json(data);
});

app.get("/api/plants", async (req, res) => {
  const data = await readDataFile("plants.json");
  res.json(data);
});

app.get("/api/ingredients", async (req, res) => {
  const data = await readDataFile("ingredients.json");
  res.json(data);
});

app.get("/api/first_aid", async (req, res) => {
  const data = await readDataFile("first_aid.json");
  res.json(data);
});

app.get("/api/sustainability", async (req, res) => {
  const data = await readDataFile("sustainability.json");
  res.json(data);
});

// Authentication routes
app.post("/api/auth/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Username and password are required" });
  }

  const users = await readDataFile("users.json");
  const user = users.find(
    (u: any) =>
      u.username?.toLowerCase() === username.toLowerCase() &&
      u.password === password
  );

  if (user) {
    return res.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email,
      },
    });
  } else {
    return res.status(401).json({ success: false, message: "Invalid username or password" });
  }
});

app.post("/api/auth/register", async (req, res) => {
  const { username, password, name, email } = req.body;
  if (!username || !password || !name || !email) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  const users = await readDataFile("users.json");
  const exists = users.some(
    (u: any) => u.username?.toLowerCase() === username.toLowerCase()
  );

  if (exists) {
    return res.status(400).json({ success: false, message: "Username already exists" });
  }

  const newUser = {
    id: String(Date.now()),
    username,
    password,
    name,
    email,
  };

  users.push(newUser);
  await writeDataFile("users.json", users);

  res.json({
    success: true,
    user: {
      id: newUser.id,
      username: newUser.username,
      name: newUser.name,
      email: newUser.email,
    },
  });
});

async function startServer() {
  // Vite integration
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
