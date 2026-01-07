import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../services/api";

export default function Header() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        getCategories().then(res => setCategories(res.data));
    }, []);

    return (
        <header className="bg-white shadow-sm">
            <nav className="container d-flex justify-content-between align-items-center py-3">
                <Link to="/" className="logo">
                    <img src="../../public/img/logo.png" alt="Logo Région" height="45" />
                </Link>

                <ul className="nav d-none d-md-flex">
                    {categories.map(c => (
                        <li key={c.id} className="nav-item">
                            <Link to={`/artisans?categorie=${c.id}`} className="nav-link">
                                {c.nom}
                            </Link>
                        </li>
                    ))}
                </ul>

                <form
                    action="/artisans"
                    method="GET"
                    className="d-none d-md-block"
                >
                    <input
                        type="text"
                        name="search"
                        className="form-control"
                        placeholder="Rechercher un artisan..."
                    />
                </form>
            </nav>
        </header>
    );
}
