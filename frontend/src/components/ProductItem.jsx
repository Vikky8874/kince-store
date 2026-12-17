import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const ProductItem = ({ id, image, name, price, category = "Apparel" }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link to={`/product/${id}`} className="product-card group" title={name}>
      <div className="product-card__media">
        <img
          className="product-card__img"
          src={image[0]}
          alt={name}
          loading="lazy"
        />
      </div>
      <div className="product-card__body">
        <p className="product-card__category">{category}</p>
        <p className="product-card__title">{name}</p>
        <p className="product-card__price">
          {currency}
          {price}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
