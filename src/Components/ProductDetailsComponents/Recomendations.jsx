import Cards from "../ProductPageComponents/Cards";
import "./Style.css";
function Recomendations({ products }) {
  return (
    <div>
      <h1>Recomendations</h1>
      <Cards Products={products} />
    </div>
  );
}
export default Recomendations;
