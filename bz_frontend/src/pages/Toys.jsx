import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Toys() {

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/products/")
      .then(res => {

        const filtered = res.data.filter(p =>
          p.category && p.category.trim().toLowerCase() === "toy"
        );

        setProducts(filtered);
      })
      .catch(err => console.log(err));
  }, []);

  // ✅ ADD TO CART
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find(item => item.id === product.id);

    if (exist) {
      cart = cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
    } else {
      cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart ✅");
  };

  // ✅ BUY NOW
  const buyNow = (product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Toys</h2>

      {products.length === 0 && (
        <p>No toys found 😢</p>
      )}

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
                objectFit: "contain",
                borderRadius: "8px"
              }}
            />

            {/* NAME */}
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
                ></span>
              ))}
            </div>

            {/* BUTTONS */}
            <button
              onClick={() => buyNow(product)}
              style={{
                marginRight: "10px",
                background: "#ffcc00",
                border: "none",
                padding: "6px 12px",
                borderRadius: "5px",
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
                padding: "6px 12px",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Add to cart
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Toys;