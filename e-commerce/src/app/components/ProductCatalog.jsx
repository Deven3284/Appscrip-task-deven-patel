
// "use client";
// import styles from "./ProductCatalog.module.css";
// import { useState, useEffect } from "react";

// // Utility to get N unique random indices from 0...max-1
// function getRandomIndices(n, max) {
//   const res = new Set();
//   while (res.size < n && res.size < max) {
//     res.add(Math.floor(Math.random() * max));
//   }
//   return Array.from(res);
// }

// function ProductCard({ product, index, newProducts, outOfStockProducts }) {
//   const isNew = newProducts.includes(index);
//   const isOutOfStock = outOfStockProducts.includes(index);
//   const [favorited, setFavorited] = useState(false);
//   const toggleFavorite = () => setFavorited(fav => !fav);

//   return (
//     <div className={styles.card}>
//       <div className={styles.cardImageWrapper}>
//         {isNew && <div className={styles.newProduct}>NEW PRODUCT</div>}
//         {isOutOfStock && <div className={styles.outOfStock}>OUT OF STOCK</div>}
//         <img src={product.image} alt={product.title} className={styles.cardImage} />
//       </div>
//       <div className={styles.cardName}>
//         {product.title.length > 28 ? product.title.slice(0, 28) + "..." : product.title}
//       </div>
//       <div className={styles.cardFooter}>
//         <div className={styles.cardPrice}>
//           Sign in or Create an account to see pricing
//         </div>
//         <span
//           className={`${styles.heart} ${favorited ? styles.heartActive : ""}`}
//           onClick={toggleFavorite}
//           role="button"
//           tabIndex={0}
//           aria-pressed={favorited}
//           aria-label={favorited ? "Unfavorite product" : "Favorite product"}
//           onKeyDown={e => { if (e.key === "Enter") toggleFavorite(); }}
//         >
//           {favorited ? "♥" : "♡"}
//         </span>

//       </div>
//     </div>
//   );
// }

// export default function ProductCatalog() {
//   const [products, setProducts] = useState([]);
//   const [newProducts, setNewProducts] = useState([]);
//   const [outOfStockProducts, setOutOfStockProducts] = useState([]);

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then(res => res.json())
//       .then((data) => {
//         setProducts(data);
//         // Pick 3 random new products and 3 random out of stock products
//         const n = Math.min(3, 18);
//         const newIdx = getRandomIndices(n, 18);
//         const outIdx = getRandomIndices(n, 18);
//         setNewProducts(newIdx);
//         setOutOfStockProducts(outIdx);
//       });
//   }, []);

//   // Always display exactly 18 products in grid (6 rows × 3 columns)
//   const displayProducts = products.slice(0, 18);

//   return (
//     <main className={styles.gridArea}>
//       <div className={styles.headerRow}>
//         <span className={styles.productCount}>
//           {displayProducts.length} ITEMS
//         </span>
//         <span className={styles.sortBy}>RECOMMENDED ▼</span>
//       </div>
//       <div className={styles.cardsGrid}>
//         {displayProducts.map((product, i) => (
//           <ProductCard
//             key={product.id}
//             product={product}
//             index={i}
//             newProducts={newProducts}
//             outOfStockProducts={outOfStockProducts}
//           />
//         ))}
//       </div>
//     </main>
//   );
// }
"use client";
import styles from "./ProductCatalog.module.css";
import { useState, useEffect } from "react";

// Utility to get N unique random indices from 0...max-1
function getRandomIndices(n, max) {
  const res = new Set();
  while (res.size < n && res.size < max) {
    res.add(Math.floor(Math.random() * max));
  }
  return Array.from(res);
}

function ProductCard({ product, index, newProducts, outOfStockProducts }) {
  const isNew = newProducts.includes(index);
  const isOutOfStock = outOfStockProducts.includes(index);
  const [favorited, setFavorited] = useState(false);
  const toggleFavorite = () => setFavorited(fav => !fav);

  return (
    <div className={styles.card}>
      <div className={styles.cardImageWrapper}>
        {isNew && <div className={styles.newProduct}>NEW PRODUCT</div>}
        {isOutOfStock && <div className={styles.outOfStock}>OUT OF STOCK</div>}
        <img src={product.image} alt={product.title} className={styles.cardImage} />
      </div>
      <div className={styles.cardName}>
        {product.title.length > 28 ? product.title.slice(0, 28) + "..." : product.title}
      </div>
      <div className={styles.cardFooter}>
        <div className={styles.cardPrice}>
          Sign in or Create an account to see pricing
        </div>
        <span
          className={`${styles.heart} ${favorited ? styles.heartActive : ""}`}
          onClick={toggleFavorite}
          role="button"
          tabIndex={0}
          aria-pressed={favorited}
          aria-label={favorited ? "Unfavorite product" : "Favorite product"}
          onKeyDown={e => { if (e.key === "Enter") toggleFavorite(); }}
        >
          {favorited ? "♥" : "♡"}
        </span>
      </div>
    </div>
  );
}

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [outOfStockProducts, setOutOfStockProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then((data) => {
        setProducts(data);
        const n = Math.min(3, 18);
        const newIdx = getRandomIndices(n, 18);
        const outIdx = getRandomIndices(n, 18);
        setNewProducts(newIdx);
        setOutOfStockProducts(outIdx);
      });
  }, []);

  const displayProducts = products.slice(0, 18);

  return (
    <main className={styles.gridArea}>
      {/* <div className={styles.filterBar}>
        <div className={styles.filterBarLeft}>
          <span className={styles.productCount}>{displayProducts.length} ITEMS</span>
          <span className={styles.hideFilter}>{"<"} HIDE FILTER</span>
        </div>
        <div className={styles.filterBarRight}>
          <span className={styles.sortBy}>RECOMMENDED ▼</span>
        </div>
      </div> */}
      <div className={styles.cardsGrid}>
        {displayProducts.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            newProducts={newProducts}
            outOfStockProducts={outOfStockProducts}
          />
        ))}
      </div>
    </main>
  );
}

