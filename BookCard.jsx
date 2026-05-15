import { Link } from "react-router-dom";
import styled from "styled-components";

const Card = styled.div`
  border: none;
  padding: 20px;
  margin: 15px;
  width: 250px;
  border-radius: 15px;
  background: white;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Button = styled.button`
  background: #111;
  color: white;
  border: none;
  padding: 10px 15px;
  margin-top: 10px;
  margin-right: 8px;
  cursor: pointer;
  border-radius: 6px;
  transition: 0.3s;

  &:hover {
    background: #2563eb;
  }
`;

const ViewButton = styled.button`
  background: #e5e7eb;
  color: #111;
  border: none;
  padding: 10px 15px;
  margin-top: 10px;
  cursor: pointer;
  border-radius: 6px;
  transition: 0.3s;

  &:hover {
    background: #d1d5db;
  }
`;

const Img = styled.img`
  width: 140px;
  height: 190px;
  border-radius: 10px;
  object-fit: cover;
  margin-bottom: 15px;
`;

const Title = styled.h3`
  color: #222;
  margin-bottom: 10px;
`;

const Price = styled.p`
  color: #2563eb;
  font-weight: bold;
  font-size: 18px;
`;

const Description = styled.p`
  font-size: 14px;
  color: #666;
  line-height: 1.5;
`;

export default function BookCard({ book, addToCart }) {
  return (
    <Card>
      <Img src={book.image} alt={book.title} />

      <Title>{book.title}</Title>

      <Price>{book.price} $</Price>

      <Description>{book.description}</Description>

      <div style={{ marginTop: "15px" }}>
        <Button onClick={() => addToCart(book)}>
          Add to Cart
        </Button>

        <Link to={`/book/${book.id}`}>
          <ViewButton>View</ViewButton>
        </Link>
      </div>
    </Card>
  );
}