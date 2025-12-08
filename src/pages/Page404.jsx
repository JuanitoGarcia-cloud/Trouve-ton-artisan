export default function NotFound() {
    return (
        <main className="container text-center py-5">
            <img src="/404.png" alt="404" style={{ maxWidth: "300px" }} />
            <h1>Page non trouvée</h1>
            <p>La page demandée n’existe pas.</p>
        </main>
    );
}