
import ProductList from './components/ProductList';
import Header from "../app/components/Header";
import RootLayout from "../app/layout";
import styles from './page.module.css';
import './globals.css';
import ProductCatalog from './components/ProductCatalog';
import SidebarFilters from './components/SiderbarFilters'; 
import Footer from './components/Footer'; 


export default function HomePage() {
  return (
    <>
        <Header/>
       <div style={{
      display: "flex",
      flexDirection: "row",
      minHeight: "100vh",
      width: "100vw",
      background: "#fff"
    }}>
      <SidebarFilters />
      <ProductCatalog />
      </div>
    <Footer/>
     
      {/* <ProductList products={products} /> */}
    </>
  );
}
