-- Banco relacional base para o MuvêApp

CREATE TABLE users (
  id UUID PRIMARY KEY,
  role VARCHAR(20) NOT NULL CHECK (role IN ('passenger', 'driver', 'admin')),
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(120),
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE driver_documents (
  id UUID PRIMARY KEY,
  driver_id UUID REFERENCES users(id),
  cnh_url TEXT NOT NULL,
  crlv_url TEXT NOT NULL,
  selfie_url TEXT NOT NULL,
  approved_by UUID REFERENCES users(id),
  approved_at TIMESTAMP
);

CREATE TABLE rides (
  id UUID PRIMARY KEY,
  passenger_id UUID REFERENCES users(id),
  driver_id UUID REFERENCES users(id),
  origin_address TEXT NOT NULL,
  destination_address TEXT NOT NULL,
  origin_lat DECIMAL(9, 6) NOT NULL,
  origin_lng DECIMAL(9, 6) NOT NULL,
  destination_lat DECIMAL(9, 6) NOT NULL,
  destination_lng DECIMAL(9, 6) NOT NULL,
  status VARCHAR(20) NOT NULL,
  price_estimate DECIMAL(10, 2),
  duration_estimate_minutes INT,
  payment_method VARCHAR(20) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE ride_events (
  id UUID PRIMARY KEY,
  ride_id UUID REFERENCES rides(id),
  event_type VARCHAR(30) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE ratings (
  id UUID PRIMARY KEY,
  ride_id UUID REFERENCES rides(id),
  passenger_id UUID REFERENCES users(id),
  driver_id UUID REFERENCES users(id),
  passenger_rating INT,
  driver_rating INT,
  comments TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE otp_codes (
  id UUID PRIMARY KEY,
  phone VARCHAR(20) NOT NULL,
  code VARCHAR(10) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE driver_presence (
  driver_id UUID PRIMARY KEY REFERENCES users(id),
  status VARCHAR(20) NOT NULL,
  last_seen TIMESTAMP NOT NULL
);
