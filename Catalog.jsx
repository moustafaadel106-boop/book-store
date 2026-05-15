import { useContext, useEffect, useState } from "react";
import { CartContext } from "../App";
import BookCard from "../components/BookCard";

export default function Catalog() {
  const { addToCart } = useContext(CartContext);

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://openlibrary.org/search.json?q=book&limit=20")
      .then((res) => res.json())
      .then((data) => {
        const formattedBooks = data.docs.map((book, index) => ({
          id: index,
          title: book.title,
          price: 100,
          image: book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
            : "https://via.placeholder.com/150",
          description:
            book.author_name?.[0] || "Unknown Author"
        }));

        setBooks(formattedBooks);
        setLoading(false);
      })
      .catch((err) => {
        console.log("API Error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "40px 20px"
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1
          style={{
            fontSize: "40px",
            color: "#222",
            marginBottom: "10px"
          }}
        >
          Our Book Catalog 📚
        </h1>

        <p
          style={{
            color: "#666",
            fontSize: "18px"
          }}
        >
          Explore our latest collection of books
        </p>
      </div>

      {/* Loading */}
      {loading ? (
        <h2 style={{ textAlign: "center", color: "#2563eb" }}>
          Loading Books...
        </h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            maxWidth: "1200px",
            margin: "auto"
          }}
        >
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              addToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}