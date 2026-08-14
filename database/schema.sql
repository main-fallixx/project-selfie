CREATE DATABASE IF NOT EXISTS selfiepetti CHARACTER SET utf8mb4;
USE selfiepetti;

CREATE TABLE admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id VARCHAR(80) PRIMARY KEY,          -- slug, e.g. 'magazine-booth'
  title VARCHAR(150) NOT NULL,
  category VARCHAR(80) NOT NULL,
  description TEXT,
  image_path VARCHAR(255),             -- e.g. 'products/magazine-booth.png'
  badge VARCHAR(60),
  focal_point VARCHAR(30) DEFAULT 'center',
  space_required VARCHAR(30),
  running_time VARCHAR(40) DEFAULT '3 to 4 hours',
  service_note TEXT,
  power_needed TINYINT(1) DEFAULT 0,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE gallery_photos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  image_path VARCHAR(255) NOT NULL,
  category VARCHAR(80),
  caption VARCHAR(200),
  sort_order INT DEFAULT 0
);

CREATE TABLE blog_posts (
  id VARCHAR(80) PRIMARY KEY,
  category VARCHAR(80),
  title VARCHAR(200) NOT NULL,
  excerpt TEXT,
  date DATE,
  read_time VARCHAR(30),
  url VARCHAR(255)
);

CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120),
  type VARCHAR(120),
  quote TEXT,
  stars TINYINT DEFAULT 5,
  sort_order INT DEFAULT 0
);

-- Reusable CMS storage for home-page copy, links, logos, service cards and
-- any future editable section. Each item is a JSON object.
CREATE TABLE content_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  collection_name VARCHAR(80) NOT NULL,
  item_key VARCHAR(120) NOT NULL,
  payload JSON NOT NULL,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY content_item_unique (collection_name, item_key)
);

-- trusted_logos, success_stories, google_reviews, services follow the same shape as above
