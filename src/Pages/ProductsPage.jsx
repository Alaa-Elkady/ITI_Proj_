import Cards from "../Components/ProductPageComponents/Cards";
import SearchBar from "../Components/ProductPageComponents/SearchBar";
import { useState } from "react";
import Loading from "./Loading";
function ProductsPage({ Products, loading }) {
  const [query, setQuery] = useState("");
  if(loading){
    return <Loading/>
  }
  const filteredProducts = Products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
      <SearchBar setQuery={setQuery} />
      <Cards Products={filteredProducts} />
    </div>
  );
}
export default ProductsPage;
