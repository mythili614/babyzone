import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function FootwearAccessories() {

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/products/")
      .then(res => {

        // ✅ footwear + accessories filter
        const filtered = res.data.filter(p =>
          p.category &&
          (
            p.category.toLowerCase().includes("footwear") ||
            p.category.toLowerCase().includes("accessories")
          )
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
      exist.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // ✅ toast message
    setMessage("Added to cart ✅");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  // ✅ BUY NOW → PRODUCT DETAIL
  const buyNow = (product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div style={{ padding: "20px" }}>

      {/* ✅ TOAST */}
      {message && (
        <div style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          background: "#28a745",
          color: "#fff",
          padding: "10px 15px",
          borderRadius: "6px",
          zIndex: 1000
        }}>
          {message}
        </div>
      )}

      <h2 style={{ marginBottom: "20px" }}>
        Footwear & Accessories
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "20px"
      }}>

        {products.map(product => (

          <div key={product.id} style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "15px",
            transition: "0.3s"
          }}
            onMouseOver={e =>
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)"
            }
            onMouseOut={e =>
              e.currentTarget.style.boxShadow = "none"
            }
          >

            {/* IMAGE */}
            <div style={{
              width: "100%",
              height: "220px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background: "#f5f5f5",
              borderRadius: "10px"
            }}>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "200px", objectFit: "contain" }}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/200";
                }}
              />
            </div>

            {/* DETAILS */}
            <h4 style={{ marginTop: "10px" }}>{product.name}</h4>
            <p style={{ fontWeight: "bold" }}>₹ {product.price}</p>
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
            <div style={{ display: "flex", gap: "10px" }}>

              <button
                onClick={() => buyNow(product)}
                style={{
                  background: "#ffcc00",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "6px",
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
                  padding: "8px 15px",
                  borderRadius: "6px",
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

export default FootwearAccessories;