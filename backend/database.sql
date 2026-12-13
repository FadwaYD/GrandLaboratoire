CREATE DATABASE IF NOT EXISTS grand_labo CHARACTER SET utf8mb4; USE grand_labo;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),email VARCHAR(150) UNIQUE,password_hash VARCHAR(255),role VARCHAR(20) DEFAULT 'admin',created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE categories(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120),slug VARCHAR(120) UNIQUE,type ENUM('equipment','reagent'),description TEXT,image_url VARCHAR(255));
CREATE TABLE partners(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120),slug VARCHAR(120) UNIQUE,country VARCHAR(80),logo_url VARCHAR(255),description TEXT,website_url VARCHAR(255));
CREATE TABLE products(id INT AUTO_INCREMENT PRIMARY KEY,type ENUM('equipment','reagent'),category_id INT,partner_id INT,name VARCHAR(200),reference VARCHAR(100),packaging VARCHAR(100),short_description VARCHAR(300),full_description TEXT,technical_specs JSON,image_url VARCHAR(255),pdf_url VARCHAR(255),is_featured BOOLEAN DEFAULT 0,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE SET NULL,FOREIGN KEY(partner_id) REFERENCES partners(id) ON DELETE SET NULL);
CREATE TABLE services(id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(150),description TEXT,icon_or_image VARCHAR(255),display_order INT DEFAULT 0);
CREATE TABLE contact_messages(id INT AUTO_INCREMENT PRIMARY KEY,full_name VARCHAR(150),organization VARCHAR(150),city VARCHAR(80),email VARCHAR(150),phone VARCHAR(40),subject VARCHAR(200),message TEXT,is_read BOOLEAN DEFAULT 0,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE site_settings(id INT AUTO_INCREMENT PRIMARY KEY,setting_key VARCHAR(80) UNIQUE,setting_value TEXT);
INSERT INTO categories(name,slug,type) VALUES('Automates de biochimie','biochimie','equipment'),('Hématologie','hematologie','equipment'),('Immunologie','immunologie','equipment'),('Diabète (HbA1c)','diabete','equipment'),('Biochimie clinique','reactifs-biochimie','reagent');
INSERT INTO partners(name,slug,country) VALUES('DiaSys','diasys','Allemagne'),('Snibe','snibe','Chine'),('Lifotronic','lifotronic','Chine'),('Medcaptain','medcaptain','Chine'),('Nihon Kohden','nihon-kohden','Japon');
INSERT INTO products(type,category_id,partner_id,name,reference,short_description,technical_specs,is_featured) VALUES
('equipment',1,1,'DiaSys respons®920','RS-920','Automate de biochimie à accès aléatoire','{"Cadence":"900 tests/h","Principe":"Photométrie","Échantillons":"120 positions"}',1),
('equipment',3,2,'Snibe Maglumi X3','MG-X3','Analyseur d''immunologie par chimiluminescence (CLIA)','{"Cadence":"180 tests/h","Principe":"CLIA","Réactifs":"15 positions"}',1),
('equipment',4,3,'Lifotronic H8','H8','Analyseur HbA1c par HPLC','{"Cadence":"~ 4 min/test","Principe":"HPLC échange d''ions"}',1),
('equipment',2,5,'Nihon Kohden MEK-6510','MEK-6510','Automate d''hématologie 5 populations','{"Cadence":"60 tests/h","Paramètres":"28"}',0),
('equipment',3,4,'Medcaptain MC-1000','MC-1000','Analyseur d''immunologie','{"Cadence":"120 tests/h"}',0),
('reagent',5,1,'DiaSys Glucose FS','1 2500 99 10 021','Réactif glucose, coffret R1','{"Conditionnement":"R1 4x50 ml"}',0);
INSERT INTO services(title,description,display_order) VALUES('Installation & mise en service','Sur site, par nos techniciens.',1),('Maintenance préventive et curative','Contrats et interventions rapides.',2),('Formation','Biologistes et techniciens.',3),('Approvisionnement en réactifs','Livraison continue.',4);
