import { useEffect, useState } from "react";
import { getArtisans } from "../services/api";
import ArtisanCard from "../components/ArtisanCard";

export default function Home() {
    const [artisans, setArtisans] = useState([]);

    useEffect(() => {
        getArtisans().then(res => {
            const sorted = res.data.sort((a, b) => b.note - a.note);
            setArtisans(sorted.slice(0, 3));
        });
    }, []);

    return (
        <main className="container py-5">
            <section>
                <h2>Comment trouver mon artisan ?</h2>
                <ol>
                    <li>Choisir une catégorie dans le menu</li>
                    <li>Choisir un artisan</li>
                    <li>Envoyer un message via le formulaire</li>
                    <li>Recevoir une réponse sous 48h</li>
                </ol>
            </section>

            <section>
                <h2>Artisans du mois</h2>
                <div className="row">
                    {artisans.map(a => (
                        <div className="col-md-4" key={a.id}>
                            <ArtisanCard artisan={a} />
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
