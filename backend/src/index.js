const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const jwt = require("jsonwebtoken");
const { randomUUID } = require("crypto");
const db = require("./db");

const app = express();
const port = process.env.PORT || 4000;
const jwtSecret = process.env.JWT_SECRET || "muveapp_dev_secret";

app.use(cors());
app.use(helmet());
app.use(express.json());

const allowedRideStatuses = [
  "requested",
  "accepted",
  "arrived",
  "in_progress",
  "completed",
  "cancelled"
];

const requireAuth = (roles = []) => (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.replace("Bearer ", "").trim();

  if (!token) {
    return res.status(401).json({ error: "Token ausente." });
  }

  try {
    const payload = jwt.verify(token, jwtSecret);
    req.user = payload;

    if (roles.length > 0 && !roles.includes(payload.role)) {
      return res.status(403).json({ error: "Acesso negado." });
    }

    return next();
  } catch (error) {
    return res.status(401).json({ error: "Token inválido." });
  }
};

const createToken = (user) =>
  jwt.sign(
    { id: user.id, role: user.role, fullName: user.full_name },
    jwtSecret,
    { expiresIn: "7d" }
  );

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "MuvêApp API" });
});

app.post("/v1/auth/otp/request", (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ error: "Telefone é obrigatório." });
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

  db.prepare(
    "INSERT INTO otp_codes (id, phone, code, expires_at) VALUES (?, ?, ?, ?)"
  ).run(randomUUID(), phone, code, expiresAt);

  return res.json({ message: "OTP enviado", code, expiresAt });
});

app.post("/v1/auth/otp/verify", (req, res) => {
  const { phone, code, fullName, role } = req.body;

  if (!phone || !code) {
    return res.status(400).json({ error: "Telefone e código são obrigatórios." });
  }

  const otp = db
    .prepare(
      "SELECT * FROM otp_codes WHERE phone = ? ORDER BY created_at DESC LIMIT 1"
    )
    .get(phone);

  if (!otp || otp.code !== code) {
    return res.status(401).json({ error: "Código inválido." });
  }

  if (new Date(otp.expires_at) < new Date()) {
    return res.status(401).json({ error: "Código expirado." });
  }

  let user = db
    .prepare("SELECT * FROM users WHERE phone = ?")
    .get(phone);

  if (!user) {
    const safeRole = role === "driver" ? "driver" : "passenger";
    const status = safeRole === "driver" ? "pending" : "active";
    const id = randomUUID();
    const name = fullName || "Usuário MuvêApp";

    db.prepare(
      "INSERT INTO users (id, role, full_name, phone, status) VALUES (?, ?, ?, ?, ?)"
    ).run(id, safeRole, name, phone, status);

    user = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
  }

  const token = createToken(user);

  return res.json({ token, user });
});

app.get("/v1/me", requireAuth(), (req, res) => {
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.user.id);
  return res.json({ user });
});

app.post("/v1/rides", requireAuth(["passenger"]), (req, res) => {
  const {
    originAddress,
    destinationAddress,
    originLat,
    originLng,
    destinationLat,
    destinationLng,
    paymentMethod,
    priceEstimate,
    durationEstimateMinutes
  } = req.body;

  if (
    !originAddress ||
    !destinationAddress ||
    originLat == null ||
    originLng == null ||
    destinationLat == null ||
    destinationLng == null ||
    !paymentMethod
  ) {
    return res.status(400).json({ error: "Dados da corrida incompletos." });
  }

  const id = randomUUID();

  db.prepare(
    `INSERT INTO rides (
      id,
      passenger_id,
      origin_address,
      destination_address,
      origin_lat,
      origin_lng,
      destination_lat,
      destination_lng,
      status,
      price_estimate,
      duration_estimate_minutes,
      payment_method
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    req.user.id,
    originAddress,
    destinationAddress,
    originLat,
    originLng,
    destinationLat,
    destinationLng,
    "requested",
    priceEstimate ?? null,
    durationEstimateMinutes ?? null,
    paymentMethod
  );

  db.prepare(
    "INSERT INTO ride_events (id, ride_id, event_type) VALUES (?, ?, ?)"
  ).run(randomUUID(), id, "requested");

  const ride = db.prepare("SELECT * FROM rides WHERE id = ?").get(id);

  return res.status(201).json({ ride });
});

app.get("/v1/rides", requireAuth(), (req, res) => {
  const { status } = req.query;
  let rides;

  if (req.user.role === "admin") {
    rides = status
      ? db.prepare("SELECT * FROM rides WHERE status = ?").all(status)
      : db.prepare("SELECT * FROM rides").all();
  } else if (req.user.role === "driver") {
    rides = status
      ? db
          .prepare("SELECT * FROM rides WHERE driver_id = ? AND status = ?")
          .all(req.user.id, status)
      : db.prepare("SELECT * FROM rides WHERE driver_id = ?").all(req.user.id);
  } else {
    rides = status
      ? db
          .prepare("SELECT * FROM rides WHERE passenger_id = ? AND status = ?")
          .all(req.user.id, status)
      : db
          .prepare("SELECT * FROM rides WHERE passenger_id = ?")
          .all(req.user.id);
  }

  return res.json({ rides });
});

app.get("/v1/rides/:id", requireAuth(), (req, res) => {
  const ride = db.prepare("SELECT * FROM rides WHERE id = ?").get(req.params.id);

  if (!ride) {
    return res.status(404).json({ error: "Corrida não encontrada." });
  }

  if (
    req.user.role !== "admin" &&
    ride.passenger_id !== req.user.id &&
    ride.driver_id !== req.user.id
  ) {
    return res.status(403).json({ error: "Acesso negado." });
  }

  const events = db
    .prepare("SELECT * FROM ride_events WHERE ride_id = ?")
    .all(req.params.id);

  return res.json({ ride, events });
});

app.patch(
  "/v1/rides/:id/status",
  requireAuth(["driver", "admin"]),
  (req, res) => {
    const { status } = req.body;

    if (!allowedRideStatuses.includes(status)) {
      return res.status(400).json({ error: "Status inválido." });
    }

    const ride = db.prepare("SELECT * FROM rides WHERE id = ?").get(req.params.id);

    if (!ride) {
      return res.status(404).json({ error: "Corrida não encontrada." });
    }

    const driverId =
      req.user.role === "driver" ? req.user.id : ride.driver_id;

    db.prepare(
      "UPDATE rides SET status = ?, driver_id = COALESCE(driver_id, ?) WHERE id = ?"
    ).run(status, driverId, req.params.id);

    db.prepare(
      "INSERT INTO ride_events (id, ride_id, event_type) VALUES (?, ?, ?)"
    ).run(randomUUID(), req.params.id, status);

    const updated = db.prepare("SELECT * FROM rides WHERE id = ?").get(req.params.id);

    return res.json({ ride: updated });
  }
);

app.post("/v1/drivers/me/status", requireAuth(["driver"]), (req, res) => {
  const { status } = req.body;

  if (!status || !["online", "offline"].includes(status)) {
    return res.status(400).json({ error: "Status inválido." });
  }

  db.prepare(
    `INSERT INTO driver_presence (driver_id, status, last_seen)
     VALUES (?, ?, ?)
     ON CONFLICT(driver_id)
     DO UPDATE SET status = excluded.status, last_seen = excluded.last_seen`
  ).run(req.user.id, status, new Date().toISOString());

  return res.json({ status });
});

app.get("/v1/admin/metrics", requireAuth(["admin"]), (_req, res) => {
  const ridesTotal = db.prepare("SELECT COUNT(*) as total FROM rides").get().total;
  const driversOnline = db
    .prepare(
      "SELECT COUNT(*) as total FROM driver_presence WHERE status = 'online'"
    )
    .get().total;
  const revenue = db
    .prepare(
      "SELECT COALESCE(SUM(price_estimate), 0) as total FROM rides WHERE status = 'completed'"
    )
    .get().total;

  return res.json({ ridesTotal, driversOnline, revenue });
});

app.listen(port, () => {
  console.log(`MuvêApp API running on port ${port}`);
});
