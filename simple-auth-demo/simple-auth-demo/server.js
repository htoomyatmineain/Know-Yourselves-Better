// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const DATA_DIR = path.join(__dirname, "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

const USERS_FILE = path.join(DATA_DIR, "users.json");
const LOGS_FILE = path.join(DATA_DIR, "logs.txt");

// ensure files
if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, "[]", "utf8");
if (!fs.existsSync(LOGS_FILE)) fs.writeFileSync(LOGS_FILE, "", "utf8");

function readUsers() {
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, "utf8") || "[]");
  } catch (e) {
    return [];
  }
}
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}
function safeFilename(name) {
  // only allow word characters, hyphen and dot for filenames; fallback if invalid
  const s = String(name).replace(/[^a-zA-Z0-9_.-]/g, "_");
  return s || "user";
}
function appendLog(line) {
  const ts = new Date().toISOString();
  const entry = `[${ts}] ${line}\n`;
  fs.appendFileSync(LOGS_FILE, entry, "utf8");
}
function appendUserFile(username, line) {
  const fname = safeFilename(username) + ".txt";
  const p = path.join(DATA_DIR, fname);
  const ts = new Date().toISOString();
  const entry = `[${ts}] ${line}\n`;
  fs.appendFileSync(p, entry, "utf8");
}

// Register
app.post("/api/register", async (req, res) => {
  const { username, email, password } = req.body || {};
  if (!username || !password || !email)
    return res
      .status(400)
      .json({ ok: false, message: "Missing username, email or password" });

  if (!/^\w{3,}$/.test(username))
    return res
      .status(400)
      .json({ ok: false, message: "Invalid username format" });
  if (!/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ ok: false, message: "Invalid email format" });
  if (password.length < 6)
    return res.status(400).json({ ok: false, message: "Password too short" });

  const users = readUsers();
  if (users.find((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return res
      .status(409)
      .json({ ok: false, message: "Username already exists" });
  }

  const hashed = await bcrypt.hash(password, 10);
  const createdAt = new Date().toISOString();
  users.push({ username, email, passwordHash: hashed, createdAt });
  writeUsers(users);

  appendLog(`REGISTER ${username} email=${email} createdAt=${createdAt}`);
  appendUserFile(
    username,
    `REGISTER username=${username} email=${email} createdAt=${createdAt}`
  );

  return res.json({
    ok: true,
    message: "Registered",
    user: { username, email, createdAt },
  });
});

// Login
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password)
    return res
      .status(400)
      .json({ ok: false, message: "Missing username or password" });

  const users = readUsers();
  const user = users.find(
    (u) => u.username.toLowerCase() === String(username).toLowerCase()
  );
  if (!user)
    return res.status(401).json({ ok: false, message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match)
    return res.status(401).json({ ok: false, message: "Invalid credentials" });

  const loggedInAt = new Date().toISOString();
  appendLog(`LOGIN ${user.username} loggedInAt=${loggedInAt}`);
  appendUserFile(
    user.username,
    `LOGIN username=${user.username} loggedInAt=${loggedInAt}`
  );

  // minimal user info returned
  return res.json({
    ok: true,
    message: "Login successful",
    user: {
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
});

// Password reset
app.post("/api/reset-password", async (req, res) => {
  const { username, newPassword } = req.body || {};
  if (!username || !newPassword)
    return res
      .status(400)
      .json({ ok: false, message: "Missing username or new password" });
  if (newPassword.length < 6)
    return res.status(400).json({ ok: false, message: "Password too short" });

  const users = readUsers();
  const user = users.find(
    (u) => u.username.toLowerCase() === String(username).toLowerCase()
  );
  if (!user)
    return res.status(404).json({ ok: false, message: "User not found" });

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  writeUsers(users);

  appendLog(`RESET_PASSWORD ${user.username}`);
  appendUserFile(user.username, `RESET_PASSWORD username=${user.username}`);

  return res.json({ ok: true, message: "Password reset successful" });
});

// Dev endpoints
app.get("/api/logs", (req, res) => {
  res.type("text/plain").send(fs.readFileSync(LOGS_FILE, "utf8"));
});
app.get("/api/users", (req, res) => {
  const list = readUsers().map((u) => ({
    username: u.username,
    email: u.email,
    createdAt: u.createdAt,
  }));
  res.json(list);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
