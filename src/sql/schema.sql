CREATE TABLE Categorie (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL
);

CREATE TABLE Specialite (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  id_categorie INT,
  FOREIGN KEY (id_categorie) REFERENCES Categorie(id)
);

CREATE TABLE Artisan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  description TEXT,
  adresse VARCHAR(255),
  ville VARCHAR(100),
  code_postal VARCHAR(10),
  note FLOAT,
  site_web VARCHAR(255),
  photo VARCHAR(255),
  id_specialite INT,
  email VARCHAR(255),
  FOREIGN KEY (id_specialite) REFERENCES Specialite(id)
);
