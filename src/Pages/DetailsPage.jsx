import { useParams } from "react-router-dom";
import ProductDetails from "../Components/ProductDetailsComponents/ProductDetails";
import Recomendations from "../Components/ProductDetailsComponents/Recomendations";
import Loading from "./Loading";

function DetailsPage({Products,loading}) {
    const {id}=useParams()
    const product =Products.filter(pro=>pro.id===id)
    const fourProducts=Products.slice(0,4)
    if(loading){
      return <Loading/>
    }
  return (
    <div>
        <ProductDetails product={product[0]}/>
        <Recomendations products={fourProducts}/>
    </div>
  )
}
export default DetailsPage;