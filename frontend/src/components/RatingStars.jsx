export default function RatingStars({ rating }) {
    const stars = Array(5).fill(0).map((_, i) => (
        <span key={i} className={i < rating ? "text-warning" : "text-secondary"}>
            ★
        </span>
    ));

    return <div>{stars}</div>;
}
