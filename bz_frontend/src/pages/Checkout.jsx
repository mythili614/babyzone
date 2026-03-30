import { useEffect, useState } from "react";

function Checkout() {

  const [cart, setCart] = useState([]);

  // ✅ Load Razorpay + cart
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    const data = JSON.parse(localStorage.getItem("cart")) || [];
    console.log("CART:", data);
    setCart(data);
  }, []);

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handlePayment = () => {

    console.log("Button clicked"); // 🔥 check this

    // ❌ Razorpay load check
    if (!window.Razorpay) {
      alert("Razorpay not loaded ❌");
      return;
    }

    if (total === 0) {
      alert("Cart empty ❌");
      return;
    }

    const options = {
      key: "rzp_test_SNrAFnQEFbGQfo", // 🔴 உங்கள் key
      amount: total * 100,
      currency: "INR",
      name: "Baby Store",
      description: "Test Payment",

      handler: function (response) {
  console.log("SUCCESS:", response);
  alert("Payment Successful ✅");
  window.location.href = "/success";
},

modal: {
  ondismiss: function () {
    alert("Payment Cancelled ❌");
  }
},
      theme: {
        color: "#ffcc00"
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>

      {cart.map(i => (
        <div key={i.id}>
          <p>{i.name}</p>
          <p>Qty: {i.qty}</p>
          <p>₹ {i.price}</p>
        </div>
      ))}

      <h3>Total: ₹ {total}</h3>

      {/* ✅ BUTTON */}
      <button
        onClick={handlePayment}
        style={{
          background: "#ffcc00",
          padding: "10px 15px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Order Now
      </button>

    </div>
  );
}

export default Checkout;