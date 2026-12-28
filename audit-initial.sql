CREATE TABLE invitations (
  id TEXT NOT NULL,
  owner_id TEXT NOT NULL,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  slug TEXT UNIQUE,
  public_data TEXT,
  published_at TEXT,
  PRIMARY KEY (owner_id, id)
);
--> statement-breakpoint
CREATE INDEX invitations_owner_updated ON invitations(owner_id, updated_at DESC);
--> statement-breakpoint
CREATE TABLE rsvps (
  id TEXT PRIMARY KEY,
  invitation_slug TEXT NOT NULL,
  guest TEXT NOT NULL,
  answer TEXT NOT NULL CHECK(answer IN ('yes','no','maybe')),
  guests INTEGER NOT NULL CHECK(guests BETWEEN 0 AND 10),
  created_at TEXT NOT NULL,
  FOREIGN KEY(invitation_slug) REFERENCES invitations(slug) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE INDEX rsvps_invitation ON rsvps(invitation_slug, created_at DESC);
--> statement-breakpoint
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  invitation_id TEXT NOT NULL,
  event_name TEXT NOT NULL,
  type TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','quoted','working','complete','cancelled')),
  amount INTEGER CHECK(amount IS NULL OR (amount >= 0 AND amount <= 10000000)),
  admin_note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX orders_owner_created ON orders(owner_id, created_at DESC);
--> statement-breakpoint
CREATE INDEX orders_status_created ON orders(status, created_at DESC);
