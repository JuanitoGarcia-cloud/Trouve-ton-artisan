import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-dark text-white mt-5 py-4">
            <div className="container">
                <h5>Pages légales</h5>
                <ul className="list-unstyled">
                    <li><Link to="/mentions-legales" className="text-white">Mentions légales</Link></li>
                    <li><Link to="/donnees-personnelles" className="text-white">Données personnelles</Link></li>
                    <li><Link to="/accessibilite" className="text-white">Accessibilité</Link></li>
                    <li><Link to="/cookies" className="text-white">Cookies</Link></li>
                </ul>

                <h5>Contact Région Auvergne-Rhône-Alpes</h5>
                <p>
                    101 cours Charlemagne<br />
                    CS 20033<br />
                    69269 LYON CEDEX 02<br />
                    +33 (0)4 26 73 40 00
                </p>
            </div>
        </footer>
    );
}
