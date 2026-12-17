import PropTypes from "prop-types";

function ProductCard({ name, price, description, inStock, image }) {
  const stockText = inStock ? "In stock" : "Out of stock";
  const stockClass = inStock ? "badge bg-success" : "badge bg-danger";

  return (
    <div className="card h-100 shadow-sm">
      <div className="row g-0 h-100">

        <div className="col-7">
          <div className="card-body">
            <h5 className="card-title">{name}</h5>
            <p className="card-text text-muted">{description}</p>
            <p className="fs-5 fw-bold">${price}</p>
            <span className={stockClass}>{stockText}</span>
          </div>
        </div>

       
        <div className="col-5">
          <img
            src={image}
            alt={name}
            className="img-fluid rounded-end h-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  name: PropTypes.string,
  price: PropTypes.number,
  description: PropTypes.string,
  inStock: PropTypes.bool,
  image: PropTypes.string,
};

export default ProductCard;