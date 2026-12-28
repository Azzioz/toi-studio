CREATE TABLE invitation_usage (
 owner_id TEXT NOT NULL,
 invitation_id TEXT NOT NULL,
 created_at TEXT NOT NULL,
 PRIMARY KEY(owner_id,invitation_id)
);
--> statement-breakpoint
INSERT INTO invitation_usage SELECT owner_id,id,updated_at FROM invitations;
--> statement-breakpoint
CREATE TABLE credit_requests (
 id TEXT PRIMARY KEY,
 owner_id TEXT NOT NULL,
 quantity INTEGER NOT NULL CHECK(quantity BETWEEN 1 AND 100),
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','granted','rejected')),
 created_at TEXT NOT NULL,
 updated_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX credit_pending_owner ON credit_requests(owner_id) WHERE status='pending';
--> statement-breakpoint
CREATE INDEX credit_owner_status ON credit_requests(owner_id,status);
--> statement-breakpoint
CREATE TRIGGER quota_before_insert BEFORE INSERT ON invitations
WHEN NOT EXISTS(SELECT 1 FROM invitations WHERE owner_id=NEW.owner_id AND id=NEW.id)
BEGIN
 SELECT CASE WHEN EXISTS(SELECT 1 FROM invitation_usage WHERE owner_id=NEW.owner_id AND invitation_id=NEW.id) THEN RAISE(ABORT,'TOI_ID_RETIRED') END;
 SELECT CASE WHEN (SELECT count(*) FROM invitation_usage WHERE owner_id=NEW.owner_id) >= 5 + COALESCE((SELECT sum(quantity) FROM credit_requests WHERE owner_id=NEW.owner_id AND status='granted'),0) THEN RAISE(ABORT,'TOI_QUOTA_EXHAUSTED') END;
END;
--> statement-breakpoint
CREATE TRIGGER quota_after_insert AFTER INSERT ON invitations
BEGIN
 INSERT INTO invitation_usage(owner_id,invitation_id,created_at) VALUES(NEW.owner_id,NEW.id,NEW.updated_at);
END;
