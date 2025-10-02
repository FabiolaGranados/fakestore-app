// page for one single product
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button, Spinner, Card } from "react-bootstrap";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  // get single product by id
  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  if (!product) return <Spinner animation="border" />;

  const handleDelete = () => {
    axios.delete(`https://fakestoreapi.com/products/${id}`).then(() => {
      navigate("/products");
    });
  };

  return (
    <Card className="m-4 p-3">
      <Card.Img src={product.image} style={{ maxHeight: "300px" }} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Card.Text>${product.price}</Card.Text>
        <Button onClick={handleDelete} variant="danger">Delete</Button>
      </Card.Body>
    </Card>
  );
}

export default ProductDetails;
