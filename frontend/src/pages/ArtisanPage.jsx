import { useEffect, useState } from "react";
import { getArtisan, sendMessage } from "../services/api";
import { useParams } from "react-router-dom";
import RatingStars from "../components/RatingStars";
import SEO from "../components/SEO";

export default function ArtisanPage() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    objet: "",
    message: ""
  });

  useEffect(() => {
    getArtisan(id).then(res => setArtisan(res.data));
  }, [id]);

  const handleSubmit = e => {
    e.preventDefault();
    if (!artisan) return;
    sendMessage(artisan.email, formData).then(() =>
      alert("Message envoyé !")
    );
  };

  if (!artisan) return <p className="text-center py-5">Chargement…</p>;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": artisan.nom,
    "image": artisan.photo || "https://www.votresite.com/logo.png",
    "description": artisan.description,
    "url": artisan.site_web || "https://www.votresite.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": artisan.adresse,
      "addressLocality": artisan.ville,
      "postalCode": artisan.code_postal,
      "addressCountry": "FR"
    }
  };

  return (
    <>
      <SEO
        title={`${artisan.nom} - Artisan ${artisan.Specialite?.nom}`}
        description={`Contactez ${artisan.nom}, spécialiste en ${artisan.Specialite?.nom} situé à ${artisan.ville}.`}
        url={`https://www.votresite.com/artisan/${artisan.id}`}
        jsonLd={jsonLd}
      />

      <main className="container py-5">
        <h2>{artisan.nom}</h2>
        <RatingStars rating={artisan.note} />
        <p>{artisan.ville} ({artisan.code_postal})</p>
        <p><strong>Spécialité :</strong> {artisan.Specialite?.nom}</p>

        <section>
          <h3>À propos</h3>
          <p>{artisan.description}</p>
        </section>

        {artisan.site_web && (
          <p>
            <a href={artisan.site_web} target="_blank" rel="noreferrer">
              Site web de l'artisan
            </a>
          </p>
        )}

        <section className="mt-5">
          <h3>Contacter l’artisan</h3>
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Votre nom"
                required
                value={formData.nom}
                onChange={e => setFormData({ ...formData, nom: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <input
                type="email"
                className="form-control"
                placeholder="Votre email"
                required
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="col-12">
              <input
                type="text"
                className="form-control"
                placeholder="Objet"
                required
                value={formData.objet}
                onChange={e => setFormData({ ...formData, objet: e.target.value })}
              />
            </div>
            <div className="col-12">
              <textarea
                className="form-control"
                rows="5"
                placeholder="Votre message"
                required
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>
            <div className="col-12">
              <button className="btn btn-primary">Envoyer</button>
            </div>
          </form>
        </section>
      </main>
    </>
  );
}
