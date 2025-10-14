// "use client";
// import styles from "./Header.module.css";
// import { useRouter } from "next/navigation";


// export default function Header() {
//   const router = useRouter();

//   return (
//     <header className={styles.header}>
//       <div className={styles.topBar}>
//         <p><span className={styles.topBarIcon}><img src="/Images/headerlogo.png" alt="Logo" /></span> Lorem ipsum dolor</p>
//         <p><span className={styles.topBarIcon}><img src="/Images/headerlogo.png" alt="Logo" /></span> Lorem ipsum dolor</p>
//         <p><span className={styles.topBarIcon}><img src="/Images/headerlogo.png" alt="Logo" /></span> Lorem ipsum dolor</p>
//       </div>
//       <div className={styles.headerRow}>
//         <div className={styles.logoSection}>
//           <img src="/Images/Logo.svg" alt="Logo" />
//         </div>
//         <div className={styles.middletext}>
//           <h1 className={styles.logoText}>LOGO</h1>
//         </div>
//         <div className={styles.actions}>
//           <form role="search" className={styles.searchForm}>
//             <input
//               type="search"
//               placeholder="Search..."
//               aria-label="Search"
//               className={styles.searchInput}
//             />
//             <button className={styles.iconBtn} type="submit" title="Search">
//               <span aria-hidden="true">🔍</span>
//             </button>
//           </form>
//           <button className={styles.iconBtn} title="Favourite" aria-label="Favourite">
//             <span aria-hidden="true">♡</span>
//           </button>
//           <button className={styles.iconBtn} title="Cart" aria-label="Cart">
//             <span aria-hidden="true">🛒</span>
//           </button>
//           <button
//             className={styles.iconBtn}
//             title="Login"
//             aria-label="Login"
//             onClick={() => router.push("/Login")}
//           >
//             <span aria-hidden="true">👤</span>
//           </button>


//           <div className={styles.langDrop}>
//             <button className={styles.iconBtn} title="Language" aria-label="Language">
//               ENG <span className={styles.arrow}>▼</span>
//             </button>
//           </div>
//         </div>
//       </div>
//       <nav className={styles.nav}>
//         <ul>
//           <li><a href="#">SHOP</a></li>
//           <li><a href="#">SKILLS</a></li>
//           <li><a href="#">STORIES</a></li>
//           <li><a href="#">ABOUT</a></li>
//           <li><a href="#">CONTACT US</a></li>
//         </ul>
//       </nav>
//       <div className={styles.texts}>
//         <h1>DISCOVER OUR PRODUCTS</h1>
//         <p>Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.</p>

//           <div className={styles.filterBar}>
//         <div className={styles.filterBarLeft}>
//           <span className={styles.productCount}>{displayProducts.length} ITEMS</span>
//           <span className={styles.hideFilter}>{"<"} HIDE FILTER</span>
//         </div>
//         <div className={styles.filterBarRight}>
//           <span className={styles.sortBy}>RECOMMENDED ▼</span>
//         </div>
//       </div>
//       </div>
//     </header>
//   );
// }

"use client";
import styles from "./Header.module.css";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <p>
          <span className={styles.topBarIcon}>
            <img src="/Images/headerlogo.png" alt="Logo" />
          </span>
          Lorem ipsum dolor
        </p>
        <p>
          <span className={styles.topBarIcon}>
            <img src="/Images/headerlogo.png" alt="Logo" />
          </span>
          Lorem ipsum dolor
        </p>
        <p>
          <span className={styles.topBarIcon}>
            <img src="/Images/headerlogo.png" alt="Logo" />
          </span>
          Lorem ipsum dolor
        </p>
      </div>
      <div className={styles.headerRow}>
        <div className={styles.logoSection}>
          <img src="/Images/Logo.svg" alt="Logo" />
        </div>
        <div className={styles.middletext}>
          <h1 className={styles.logoText}>LOGO</h1>
        </div>
        <div className={styles.actions}>
          <form role="search" className={styles.searchForm}>
            <input
              type="search"
              placeholder="Search..."
              aria-label="Search"
              className={styles.searchInput}
            />
            <button className={styles.iconBtn} type="submit" title="Search">
              <span aria-hidden="true">🔍</span>
            </button>
          </form>
          <button className={styles.iconBtn} title="Favourite" aria-label="Favourite">
            <span aria-hidden="true">♡</span>
          </button>
          <button className={styles.iconBtn} title="Cart" aria-label="Cart">
            <span aria-hidden="true">🛒</span>
          </button>
          <button
            className={styles.iconBtn}
            title="Login"
            aria-label="Login"
            onClick={() => router.push("/Login")}
          >
            <span aria-hidden="true">👤</span>
          </button>
          <div className={styles.langDrop}>
            <button className={styles.iconBtn} title="Language" aria-label="Language">
              ENG <span className={styles.arrow}>▼</span>
            </button>
          </div>
        </div>
      </div>
      <nav className={styles.nav}>
        <ul>
          <li><a href="#">SHOP</a></li>
          <li><a href="#">SKILLS</a></li>
          <li><a href="#">STORIES</a></li>
          <li><a href="#">ABOUT</a></li>
          <li><a href="#">CONTACT US</a></li>
        </ul>
      </nav>
      <div className={styles.texts}>
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
        </p>
        {/* Filter bar as per PDF design */}
        <div className={styles.filterBar}>
          <div className={styles.filterBarLeft}>
            <span className={styles.productCount}>18 ITEMS</span>
            <span className={styles.hideFilter}>&lt; HIDE FILTER</span>
          </div>
          <div className={styles.filterBarRight}>
            <span className={styles.sortBy}>RECOMMENDED ▼</span>
          </div>
        </div>
      </div>
    </header>
  );
}
