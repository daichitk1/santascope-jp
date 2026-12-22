CREATE TABLE players (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_hash TEXT NOT NULL UNIQUE CHECK(length(session_hash)=64),
  nickname TEXT NOT NULL CHECK(length(nickname) BETWEEN 1 AND 12),
  tag TEXT NOT NULL UNIQUE CHECK(length(tag)=6),
  last_seen INTEGER NOT NULL,
  best_points INTEGER CHECK(best_points BETWEEN 0 AND 31000),
  best_centis INTEGER CHECK(best_centis BETWEEN 2000 AND 6000),
  best_at INTEGER,
  CHECK((best_points IS NULL) = (best_centis IS NULL) AND (best_points IS NULL) = (best_at IS NULL))
);

CREATE TABLE shifts (
  ticket TEXT PRIMARY KEY NOT NULL,
  player INTEGER NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  opened INTEGER NOT NULL,
  step INTEGER NOT NULL DEFAULT 0 CHECK(step BETWEEN 0 AND 5),
  progress TEXT NOT NULL DEFAULT '[]',
  finished INTEGER,
  receipt TEXT,
  points INTEGER CHECK (points BETWEEN 0 AND 31000),
  centis INTEGER CHECK (centis BETWEEN 2000 AND 6000),
  CHECK((step=5)=(finished IS NOT NULL))
);

CREATE TABLE game_usage (
  bucket TEXT PRIMARY KEY,
  day INTEGER NOT NULL DEFAULT -1,
  used INTEGER NOT NULL DEFAULT 0 CHECK (used >= 0)
) WITHOUT ROWID;

CREATE TABLE board_size (
  id INTEGER PRIMARY KEY CHECK (id=1),
  ranked INTEGER NOT NULL CHECK (ranked>=0)
);

CREATE INDEX players_by_activity ON players(last_seen);

CREATE INDEX world_board ON players(best_points DESC,best_centis,best_at,id) WHERE best_points IS NOT NULL;

CREATE UNIQUE INDEX one_live_shift ON shifts(player) WHERE finished IS NULL;

CREATE INDEX personal_records ON shifts(player,points DESC,centis,finished);

CREATE INDEX open_shifts ON shifts(opened) WHERE finished IS NULL;

CREATE TRIGGER board_add AFTER INSERT ON players
WHEN NEW.best_points IS NOT NULL
BEGIN
  UPDATE board_size SET ranked=ranked+1 WHERE id=1;
END;

CREATE TRIGGER board_change AFTER UPDATE OF best_points ON players
WHEN (OLD.best_points IS NULL) <> (NEW.best_points IS NULL)
BEGIN
  UPDATE board_size SET ranked=ranked + CASE WHEN NEW.best_points IS NULL THEN -1 ELSE 1 END WHERE id=1;
END;

CREATE TRIGGER board_remove AFTER DELETE ON players
WHEN OLD.best_points IS NOT NULL
BEGIN
  UPDATE board_size SET ranked=ranked-1 WHERE id=1;
END;
INSERT INTO board_size(id, ranked) VALUES (1, 0);
INSERT INTO game_usage(bucket) VALUES ('register'),('rename'),('refresh'),('start'),('public_board'),('player_board');
