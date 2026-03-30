import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {

  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  const removeItem = (id) => {
    const updated = cart.filter(i => i.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart</h2>

      {cart.map(item => (
        <div key={item.id}>
          <h4>{item.name}</h4>
          <p>Qty: {item.qty}</p>
          <p>₹ {item.price}</p>
          <button className="custom-btn" onClick={() => removeItem(item.id)}>
  Remove
</button>

<button className="custom-btn" onClick={() => navigate("/checkout")}>
  Checkout
</button>
    
    </div>
      ))}
    </div>
  );
}

export default Cart;