import { useParams } from "react-router-dom";
import ProductDetails from "../Components/ProductDetailsComponents/ProductDetails";
import Recomendations from "../Components/ProductDetailsComponents/Recomendations";

function DetailsPage({Products}) {
    const {id}=useParams()
    const product =Products.filter(pro=>pro.id===id)
    const fiveProducts=Products.slice(0,4)
  return (
    <div>
        <ProductDetails product={product[0]}/>
        <Recomendations products={fiveProducts}/>
    </div>
  )
}
export default DetailsPage;