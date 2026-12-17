-- EcoWise database schema. Applied by `pnpm db:init` (src/db/init.js).
-- Safe to run multiple times.

CREATE TABLE IF NOT EXISTS users (
  id            INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  name          VARCHAR(100)  NOT NULL,
  email         VARCHAR(255)  NOT NULL,
  password_hash VARCHAR(255)  NOT NULL,
  location      VARCHAR(120)  NULL,
  created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Carbon tips shown on the Dashboard. category matches scans.category, or 'General'.
-- Content lives in seed.sql.
CREATE TABLE IF NOT EXISTS tips (
  id         INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  category   VARCHAR(60)   NOT NULL,
  title      VARCHAR(120)  NOT NULL,
  body       VARCHAR(500)  NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_tips_title (title),
  KEY idx_tips_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One row per product analysed on the Detection page
CREATE TABLE IF NOT EXISTS scans (
  id         INT UNSIGNED      NOT NULL AUTO_INCREMENT,
  user_id    INT UNSIGNED      NOT NULL,
  item_name  VARCHAR(120)      NOT NULL,
  category   VARCHAR(60)       NOT NULL,
  quantity   INT UNSIGNED      NOT NULL DEFAULT 1,
  carbon_kg  DECIMAL(12, 3)    NOT NULL,
  eco_score  TINYINT UNSIGNED  NOT NULL,
  created_at DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_scans_user_created (user_id, created_at),
  CONSTRAINT fk_scans_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
