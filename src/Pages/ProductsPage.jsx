import Cards from '../Components/ProductPageComponents/Cards';
import SearchBar from '../Components/ProductPageComponents/SearchBar'
import { useState } from 'react';
function ProductsPage({Products}) {
    const [query, setQuery] = useState("");

  const filteredProducts = Products.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
        <SearchBar setQuery={setQuery}/>
        <Cards Products={filteredProducts} />
    </div>
  )
}
export default ProductsPage;