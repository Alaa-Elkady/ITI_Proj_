import Card from "./Card";
import './Style.css'
function Cards({ Products }) {
  return (
    <div className="cards">
      {Products.map((prod) => {
       return <Card key={prod.id} pro={prod} />;
      })}
    </div>
  );
}
export default Cards;
