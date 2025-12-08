import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ArtisansList from "./pages/ArtisansList";
import ArtisanPage from "./pages/ArtisanPage";
import LegalPage from "./pages/LegalPage";
import NotFound from "./pages/NotFound";

export default function App() {
    return (
        <BrowserRouter>
            <Header />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/artisans" element={<ArtisansList />} />
                <Route path="/artisan/:id" element={<ArtisanPage />} />

                <Route path="/mentions-legales" element={<LegalPage title="Mentions légales" />} />
                <Route path="/donnees-personnelles" element={<LegalPage title="Données personnelles" />} />
                <Route path="/accessibilite" element={<LegalPage title="Accessibilité" />} />
                <Route path="/cookies" element={<LegalPage title="Cookies" />} />

                <Route path="*" element={<NotFound />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}
