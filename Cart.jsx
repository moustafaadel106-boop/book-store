import { useContext } from "react";
import { CartContext } from "../App";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    alert(`Total Price = ${total} $`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "40px 20px"
      }}
    >
      {/* Title */}
      <h1 className="text-center text-primary mb-4">
        Shopping Cart 🛒
      </h1>

      {/* Empty Cart */}
      {cart.length === 0 ? (
        <div className="text-center mt-5">
          <h2>Your cart is empty 😢</h2>
          <p>Add some books to continue shopping</p>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div
            style={{
              maxWidth: "900px",
              margin: "auto"
            }}
          >
            {cart.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: "white",
                  padding: "20px",
                  marginBottom: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                }}
              >
                {/* Left Side */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center"
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "80px",
                      height: "110px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginRight: "20px"
                    }}
                  />

                  <div>
                    <h3>{item.title}</h3>
                    <p style={{ color: "#2563eb", fontWeight: "bold" }}>
                      {item.price} $
                    </p>
                  </div>
                </div>

                {/* Remove Button (Bootstrap) */}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="text-center mt-4">
            <h2>Total Price: {total} $</h2>

            {/* Checkout Button (Bootstrap) */}
            <button
              className="btn btn-dark px-4 mt-3"
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}