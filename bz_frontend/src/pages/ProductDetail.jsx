import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
   
    axios.get("http://127.0.0.1:8000/products/")
      .then(res => {
        const found = res.data.find(p => p.id === parseInt(id));
        setProduct(found);
      })
      .catch(err => console.log(err));
  }, [id]);

  const addToCart = () => {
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

  const buyNow = () => {
    addToCart();
    navigate("/checkout");
  };

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <img src={product.image} width="300" />

      <h2>{product.name}</h2>
      <p>₹ {product.price}</p>
      <p>{product.age}</p>

      <button
  onClick={addToCart}
  style={{
    background: "#ffcc00",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    marginRight: "10px"
  }}
>
  Add to cart
</button>
     <button
  onClick={buyNow}
  style={{
    background: "#ffcc00",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  }}
>
  Buy Now
</button>
    </div>
  );
}

export default ProductDetail;