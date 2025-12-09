import './Style.css'
import { Link } from 'react-router-dom'

function Card({pro}) {
  return (
    <div className="card">
      <img src={pro.image_path} alt="" className="card__img" />
      <div className="card__body">
        <div className="card__title">{pro.name}</div>
        <div className="card__desc">{pro.description}</div>
        <div className="card__price">{pro.price} <span> $ </span></div>
        <div className="card__overlay">
          <Link to={`/product/${pro.id}`}><button className="card__btn">View Details</button></Link>
        </div>
      </div>
    </div>
  );
}
export default Card;
