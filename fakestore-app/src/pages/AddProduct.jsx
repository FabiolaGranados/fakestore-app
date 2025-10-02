// form to add new product
import { useState } from "react";
import axios from "axios";
import { Form, Button, Container } from "react-bootstrap";

function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("https://fakestoreapi.com/products", {
      title,
      price,
      description: desc,
      category,
    }).then(() => {
      alert("Product created!");
    });
  };

  return (
    <Container className="mt-5">
      <h2>Add Product</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Label>Title</Form.Label>
          <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Price</Form.Label>
          <Form.Control value={price} onChange={(e) => setPrice(e.target.value)} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Description</Form.Label>
          <Form.Control value={desc} onChange={(e) => setDesc(e.target.value)} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Category</Form.Label>
          <Form.Control value={category} onChange={(e) => setCategory(e.target.value)} />
        </Form.Group>
        <Button type="submit" className="mt-3">Add</Button>
      </Form>
    </Container>
  );
}

export default AddProduct;
