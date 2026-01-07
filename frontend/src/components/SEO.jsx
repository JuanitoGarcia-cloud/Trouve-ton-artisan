import { Helmet } from "react-helmet";

export default function SEO({ title, description, url, jsonLd }) {
    return (
        <Helmet>
            {/* Title et meta description */}
            <title>{title}</title>
            <meta name="description" content={description} />

            {/* Open Graph / réseaux sociaux */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            {url && <meta property="og:url" content={url} />}
            <meta property="og:type" content="website" />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />

            {/* JSON-LD */}
            {jsonLd && (
                <script type="application/ld+json">
                    {JSON.stringify(jsonLd)}
                </script>
            )}
        </Helmet>
    );
}
