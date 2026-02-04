const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");

const dataDir = path.join(__dirname, "..", "data");
const dbPath = path.join(dataDir, "muveapp.sqlite");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    role TEXT NOT NULL CHECK (role IN ('passenger', 'driver', 'admin')),
    full_name TEXT NOT NULL,
    phone TEXT UNIQUE NOT NULL,
    email TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS driver_documents (
    id TEXT PRIMARY KEY,
    driver_id TEXT REFERENCES users(id),
    cnh_url TEXT NOT NULL,
    crlv_url TEXT NOT NULL,
    selfie_url TEXT NOT NULL,
    approved_by TEXT REFERENCES users(id),
    approved_at TEXT
  );

  CREATE TABLE IF NOT EXISTS rides (
    id TEXT PRIMARY KEY,
    passenger_id TEXT REFERENCES users(id),
    driver_id TEXT REFERENCES users(id),
    origin_address TEXT NOT NULL,
    destination_address TEXT NOT NULL,
    origin_lat REAL NOT NULL,
    origin_lng REAL NOT NULL,
    destination_lat REAL NOT NULL,
    destination_lng REAL NOT NULL,
    status TEXT NOT NULL,
    price_estimate REAL,
    duration_estimate_minutes INTEGER,
    payment_method TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS ride_events (
    id TEXT PRIMARY KEY,
    ride_id TEXT REFERENCES rides(id),
    event_type TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS ratings (
    id TEXT PRIMARY KEY,
    ride_id TEXT REFERENCES rides(id),
    passenger_id TEXT REFERENCES users(id),
    driver_id TEXT REFERENCES users(id),
    passenger_rating INTEGER,
    driver_rating INTEGER,
    comments TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS otp_codes (
    id TEXT PRIMARY KEY,
    phone TEXT NOT NULL,
    code TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS driver_presence (
    driver_id TEXT PRIMARY KEY REFERENCES users(id),
    status TEXT NOT NULL,
    last_seen TEXT NOT NULL
  );
`);

module.exports = db;
