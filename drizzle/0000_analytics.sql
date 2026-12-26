CREATE TABLE portfolio_analytics (
  day_utc TEXT NOT NULL,
  page TEXT NOT NULL,
  event TEXT NOT NULL,
  total INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(day_utc,page,event)
);
