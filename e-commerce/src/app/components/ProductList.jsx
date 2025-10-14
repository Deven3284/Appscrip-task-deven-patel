
import ProductCard from './ProductCard';

export default function ProductList({ products }) {
  return (
    <section className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
