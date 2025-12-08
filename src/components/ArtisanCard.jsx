import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

export default function ArtisanCard({ artisan }) {
    return (
        <Link to={`/artisan/${artisan.id}`} className="card shadow-sm mb-3 text-decoration-none text-dark">
            <div className="card-body">
                <h5 className="card-title">{artisan.nom}</h5>
                <RatingStars rating={artisan.note} />
                <p className="mt-2">{artisan.Specialite?.nom}</p>
                <p className="text-muted">{artisan.ville} ({artisan.code_postal})</p>
            </div>
        </Link>
    );
}
