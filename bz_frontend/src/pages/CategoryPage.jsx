import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CategoryPage({ title, filterKey }) {

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/products/")
      .then(res => {
        const filtered = res.data.filter(p =>
          p.category?.toLowerCase().includes(filterKey)
        );
        setProducts(filtered);
      })
      .catch(err => console.log(err));
  }, [filterKey]);

  // ✅ ADD TO CART
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find(item => item.id === product.id);

    if (exist) {
      exist.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    setMessage("Added to cart ✅");
    setTimeout(() => setMessage(""), 2000);
  };

  // ✅ BUY NOW → DETAIL PAGE
  const buyNow = (product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div style={{ padding: "20px" }}>

      {/* TOAST */}
      {message && (
        <div style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          background: "#28a745",
          color: "#fff",
          padding: "10px",
          borderRadius: "6px"
        }}>
          {message}
        </div>
      )}

      <h2>{title}</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "20px"
      }}>

        {products.map(product => (
          <div key={product.id} style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "10px"
          }}>

            {/* IMAGE */}
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain"
              }}
            />

            <h4>{product.name}</h4>
            <p>₹ {product.price}</p>
            <p>{product.age}</p>

            {/* COLORS */}
            <div style={{ marginBottom: "10px" }}>
              {product.color?.split(",").map((c, i) => (
                <span
                  key={i}
                  style={{
                    width: "15px",
                    height: "15px",
                    background: c.trim(),
                    borderRadius: "50%",
                    display: "inline-block",
                    marginRight: "5px",
                    border: "1px solid #000"
                  }}
                />
              ))}
            </div>

            {/* ✅ FIXED BUTTONS */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => buyNow(product)}
                style={{
                  background: "#ffcc00",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Buy Now
              </button>

              <button
                onClick={() => addToCart(product)}
                style={{
                  background: "#ffcc00",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Add to cart
              </button>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default CategoryPage;