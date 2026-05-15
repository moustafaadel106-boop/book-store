import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch("https://openlibrary.org/search.json?q=book&limit=20")
      .then((res) => res.json())
      .then((data) => {
        const books = data.docs.map((b, index) => ({
          id: index,
          title: b.title,
          price: 100,
          image: b.cover_i
            ? `https://covers.openlibrary.org/b/id/${b.cover_i}-L.jpg`
            : "https://via.placeholder.com/150",
          description: b.author_name?.[0] || "Unknown Author"
        }));

        const found = books.find((b) => b.id === Number(id));
        setBook(found);
      });
  }, [id]);

  if (!book) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <img src={book.image} alt={book.title} style={{ width: "200px" }} />
      <h2>{book.title}</h2>
      <p>{book.price} $</p>
      <p>{book.description}</p>

      <button onClick={() => navigate("/catalog")}>
        Back to Catalog
      </button>
    </div>
  );
}