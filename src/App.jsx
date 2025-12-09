import { useEffect, useState } from "react";
import Header from "./Components/header";
import ProductsPage from "./Pages/ProductsPage";
import DetailsPage from "./Pages/DetailsPage";
import BlogPage from "./Pages/BlogPage";
import { Route, BrowserRouter,Routes } from "react-router-dom";
function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
   const getProducts = async () => {
      try {
        const res = await fetch("https://furniture-api.fly.dev/v1/products");
        const data = await res.json();
        setProducts(data.data);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    };

    getProducts();
  }, []);
  return (
    <>
     

      <BrowserRouter>
       <Header />
       <Routes>
         <Route path="/" element={<ProductsPage Products={products} loading={loading} />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/product/:id" element={<DetailsPage  Products={products} loading={loading}/>} />
       </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
