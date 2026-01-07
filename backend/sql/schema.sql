CREATE TABLE Categorie (
  Id_categorie INT AUTO_INCREMENT PRIMARY KEY,
  Nom_categorie VARCHAR(50) NOT NULL
);

CREATE TABLE Specialite (
  Id_specialite INT AUTO_INCREMENT PRIMARY KEY,
  Nom_specialite VARCHAR(50) NOT NULL,
  Id_categorie INT,
  FOREIGN KEY (Id_categorie) REFERENCES Categorie(Id_categorie)
);

CREATE TABLE Artisan (
  Id_artisan INT(11) AUTO_INCREMENT PRIMARY KEY,
  Nom_artisan VARCHAR(50) NOT NULL,
  Nom_specialite VARCHAR(50) NOT NULL,
  A_propos TEXT,
  Note DECIMAL(2,1) NOT NULL,
  Ville VARCHAR(50) NOT NULL ,
  Email VARCHAR(250) NOT NULL ,
  Site_web VARCHAR(250) NULL ,
  Nom_categorie VARCHAR(50) NOT NULL ,
  Top_mois VARCHAR(4) NOT NULL ,
  PRIMARY KEY (Id_artisan),
  FOREIGN KEY (Id_specialite) REFERENCES Specialite(Id_specialite)
);
