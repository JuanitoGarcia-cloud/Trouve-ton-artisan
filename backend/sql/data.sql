INSERT INTO Categorie (Id_categorie, Nom_categorie) VALUES
(1, 'Alimentation'),
(2, 'Bâtiment'),
(3, 'Fabrication'),
(4, 'Services');

INSERT INTO Specialite (Id_specialite, Nom_specialite, Id_categorie) VALUES
(1, 'Boucher', 1),
(2, 'Boulanger', 1),
(3, 'Chocolatier', 1),
(4, 'Traiteur', 1),
(5, 'Chauffagiste', 2),
(6, 'Electricien', 2),
(7, 'Menuisier', 2),
(8, 'Plombier', 2),
(9, 'Bijoutier', 3),
(10, 'Couturier', 3),
(11, 'Ferronnier', 3),
(12, 'Coiffeur', 4),
(13, 'Fleuriste', 4),
(14, 'Toiletteur', 4),
(15, 'Webdesign', 4);

INSERT INTO Artisan (`Id_artisan`, `Nom_artisan`, `Nom_specialite`, `A_propos`, `Note`, `Ville`, `Email`, `Site_web`, `Nom_categorie`, `Top_mois`) VALUES
(1, 'Boucherie Dumont', 'Boucher', NULL , 4.5, 'Lyon', 'boucherie.dumont@gmail.com', NULL , 'Alimentation', 'FAUX'),
(2, 'Au pain chaud', 'Boulanger', NULL , 4.8, 'Montélimar', 'aupainchaud@hotmail.com', NULL , 'Alimentation', 'VRAI'),
(3, 'Chocolaterie Labbé', 'Chocolatier', NULL , 4.9, 'Lyon', 'chocolaterie-labbe@gmail.com', 'https://chocolaterie-labbe.fr' , 'Alimentation', 'VRAI'),
(4, 'Traiteur Truchon', 'Traiteur', NULL , 4.1, 'Lyon', 'contact@truchon-traiteur.fr', 'https://truchon-traiteur.fr' , 'Alimentation', 'FAUX'),
(5, 'Orville Salmons', 'Chauffagiste', NULL , 5.0, 'Evian', 'o-salmons@live.com', NULL , 'Bâtiment', 'VRAI'),
(6, 'Mont Blanc Electricité', 'Electricien', NULL , 4.5, 'Chamonix', 'contact@mont-blanc_electricite.com', 'https://mont-blanc_electricite.com' , 'Bâtiment', 'FAUX'),
(7, 'Boutot & fils', 'Menuisier', NULL , 4.7, 'Bourg-en-bresse', 'boutot-menuiserie@gmail.com', 'https://boutot-menuiserie.com' , 'Bâtiment', 'FAUX'),
(8, 'Vallis Bellemare', 'Plombier', NULL , 4.0, 'Vienne', 'v.bellemare@gmail.com', 'https://plomberie-bellemare.com' , 'Bâtiment', 'FAUX'),
(9, 'Claude Quinn', 'Bijoutier', NULL , 4.0, 'Aix-les-bains', 'claude.quinn@gmail.com', NULL , 'Fabrication', 'FAUX'),
(10, 'Amitee Lécuyer', 'Couturier', NULL , 4.5, 'Annecy', 'a.amitee@hotmail.com', 'https://lecuyer-couture.com' , 'Fabrication', 'FAUX'),
(11, 'Ernest Carigan', 'Ferronnier', NULL , 5.0, 'Le_Puy-en-Velay', 'e-carigan@hotmail.com', NULL , 'Fabrication', 'FAUX'),
(12, 'Royden Charbonneau', 'Coiffeur', NULL , 3.8, 'Saint-Priest', 'r.charbonneau@gmail.com', NULL , 'Services', 'FAUX'),
(13, 'Leala_Dennis', 'Coiffeur', NULL , 3.8, 'Chambéry', 'l.dennos@hotmail.com', 'https://coiffure-leala-chambery.fr' , 'Services', 'FAUX'),
(14, 'C\'est sup\'hair', 'Coiffeur', NULL , 4.1, 'Romans-sur-isère', 'sup-hair@gmail.com', 'https://sup-hair.fr' , 'Services', 'FAUX'),
(15, 'Le monde des fleurs', 'Fleuriste', NULL , 4.6, 'Annonay', 'contact@le-monde-des-fleurs-annonay.fr', NULL , 'Services', 'FAUX'),
(16, 'Valérie Laredoute', 'Toiletteur', NULL , 4.5, 'Valence', 'v-laredoute@gmail.com', NULL , 'Services', 'FAUX'),
(17, 'CM Graphisme', 'Webdesign', NULL , 4.4, 'Valence', 'contact@cm-graphisme.fr', 'https://cm-graphisme.fr' , 'Services', 'FAUX');