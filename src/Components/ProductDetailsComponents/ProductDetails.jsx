import "./Style.css"
function ProductDetails({ product }) {
  return (
    <div className="details__section">
      <h1 className="product__title">{product.name}</h1>
      <div className="details">
        <img src={product.image_path} alt="" className="product_img" />
        <div className="product__details">
          <div className="product_id">
            <span>product id : </span>
            {product.id}
          </div>
          <div className="product__name">
            <span>product name : </span>
            {product.name}
          </div>
          <div className="product__category">
            <span>product category : </span>
            {product.category}
          </div>
          <div className="product__desc">
            <span>product description : </span>
            {product.description}
          </div>
          <div className="product__old__price">
            {" "}
            <span>Old price : </span>
            <i className="line">{product.price}</i> $
          </div>
          <div className="product__new__price">
            <span>new price : </span> {product.discount_price} $
          </div>
          <div className="product__stock">
            <span>product stock : </span>
            {product.stock}
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProductDetails;
