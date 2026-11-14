-- Curtidas anônimas das cartas. Uma linha por (carta, navegador).
CREATE TABLE IF NOT EXISTS likes (
  card_slug  TEXT    NOT NULL,
  -- Identificador aleatório do navegador (cookie nrl_voter).
  voter      TEXT    NOT NULL,
  -- SHA-256 do IP com sal; o IP em si nunca é gravado. Usado só para limitar abuso.
  ip_hash    TEXT    NOT NULL,
  -- Milissegundos desde 1970 (Date.now()).
  created_at INTEGER NOT NULL,
  PRIMARY KEY (card_slug, voter)
);

CREATE INDEX IF NOT EXISTS likes_by_voter ON likes (voter);
CREATE INDEX IF NOT EXISTS likes_by_ip ON likes (ip_hash, created_at);
