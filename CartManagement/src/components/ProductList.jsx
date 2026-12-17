import { Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  return (
    <Row>
      {products.map(product => (
        <Col key={product.id} md={6} lg={4} xl={4} xs={12} className="mb-4">
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
};
export default ProductList;
