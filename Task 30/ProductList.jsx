import PropTypes from "prop-types";
import ProductCard from "./ProductCard";

function ProductList({ products }) {
 
  if (!products || products.length === 0) {
    return (
      <div className="alert alert-warning text-center" role="alert">
        No products available.
      </div>
    );
  }


  const productCards = products.map((product) => (
    <div className="col-12 col-md-6 col-lg-4" key={product.id}>
      <ProductCard
        name={product.name}
        price={product.price}
        description={product.description}
        inStock={product.inStock}
        image={product.image}
      />
    </div>
  ));

  return <div className="row g-4">{productCards}</div>;
}

ProductList.propTypes = {
  products: PropTypes.array,
};

export default ProductList;