export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />
      <h3>{product.title}</h3>
      <p>{product.price} USD</p>
      <button>Add to Cart</button>
    </article>
  );
}
