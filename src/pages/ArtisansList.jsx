import { useEffect, useState } from "react";
import { getArtisans, searchArtisans } from "../services/api";
import ArtisanCard from "../components/ArtisanCard";

export default function ArtisansList() {
    const [artisans, setArtisans] = useState([]);

    const params = new URLSearchParams(window.location.search);
    const search = params.get("search");

    useEffect(() => {
        if (search) {
            searchArtisans(search).then(res => setArtisans(res.data));
        } else {
            getArtisans().then(res => setArtisans(res.data));
        }
    }, [search]);

    return (
        <main className="container py-5">
            <h2>Liste des artisans</h2>
            <div className="row">
                {artisans.map(a => (
                    <div className="col-md-4" key={a.id}>
                        <ArtisanCard artisan={a} />
                    </div>
                ))}
            </div>
        </main>
    );
}
