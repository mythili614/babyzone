import { useNavigate } from "react-router-dom";

function Success() {

  const navigate = useNavigate();

  return (
    <div style={{
      textAlign: "center",
      padding: "50px"
    }}>
      <h1>✅ Payment Successful</h1>

      <p style={{ marginBottom: "20px" }}>
        Order placed successfully
      </p>

      <button
        onClick={() => navigate("/")}
        style={{
          background: "#ffcc00",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
        onMouseOver={e => e.target.style.background = "#e6b800"}
        onMouseOut={e => e.target.style.background = "#ffcc00"}
      >
        Back Home
      </button>
    </div>
  );
}

export default Success;