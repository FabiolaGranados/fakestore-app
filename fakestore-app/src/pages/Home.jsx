import React from 'react';
import { Button, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Home () {
    const navigate = useNavigate();

    return (
        <Container className="text-center mt-5">
            <h1>Welcome to Fakestore!</h1>
            <p>Browse our products and manage your store.</p>
            <Button onClick={() => navigate('/products')}>View Products</Button>
        </Container>
    );

}

    export default Home;

