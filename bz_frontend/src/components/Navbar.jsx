import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { FaChevronDown } from "react-icons/fa";

function Navbar(){

  const banners = [
    "Get Rs:250 additional off on cart value of Rs:2999 and above",
    "Autumn winter 2025 is here! Dress your little one in soft fabrics 🧸"
  ];

  const [index,setIndex] = useState(0);
  const [showAll,setShowAll] = useState(false);
  const [open,setOpen] = useState(false);

  // ✅ LOGIN POPUP STATE
  const [showLogin, setShowLogin] = useState(false);

  const navRef = useRef();

  // banner auto change
  useEffect(()=>{
    const interval = setInterval(()=>{
      setIndex((prev)=>(prev+1)%banners.length);
    },3000);
    return ()=>clearInterval(interval);
  },[]);

  // outside click close
  useEffect(()=>{
    function handleClickOutside(e){
      if(navRef.current && !navRef.current.contains(e.target)){
        setShowAll(false);
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return ()=> document.removeEventListener("mousedown", handleClickOutside);
  },[]);

  return(
    <>
    {/* TOP BANNER */}
    <div className="top-banner">
      {banners[index]}
    </div>

    {/* NAVBAR */}
    <div className="navbar">

      <div className="logo">
        <img src="/images/logo1.jpg" alt="logo"/>
        <img src="/images/logo2.png" alt="logo"/>
      </div>

      <div className="search-area">
        <input className="search-box" placeholder="Search here"/>
        <button className="mic-btn">🎤</button>
        <input className="ask-box" placeholder="Ask something..."/>
      </div>

      <div className="menu">
        <Link className="active" to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/forum">Forum</Link>
        <Link to="/parenting">Parenting classes</Link>

        {/* ✅ ACCOUNT BUTTON */}
        <span 
          onClick={() => setShowLogin(true)}
          style={{ cursor: "pointer" }}
        >
          Account
        </span>

        <Link to="/cart">Cart 🛒</Link>
      </div>

    </div>

    {/* CATEGORY BAR */}
    <div className="category-bar" ref={navRef}>

      {/* ALL CATEGORIES */}
      <div className="category">
        <Link 
          to="/all"
          className="category-item"
          onClick={(e)=>{
            e.stopPropagation();
            setShowAll(prev => !prev);
            setOpen(false);
          }}
        >
          All categories <FaChevronDown/>
        </Link>

        {showAll && (
          <div className="all-category-box">
            <div className="mega-column">
              <h4>New Baby clothing</h4>
              <p>Onesies</p>
              <p>Nightwear</p>
              <p>Dresses</p>
            </div>

            <div className="mega-column">
              <h4>Baby boys clothing</h4>
              <p>T-shirts</p>
              <p>Shirts</p>
              <p>Shorts</p>
            </div>

            <div className="mega-column">
              <h4>Baby girls clothing</h4>
              <p>Dresses</p>
              <p>Frocks</p>
              <p>Leggings</p>
            </div>

            <div className="mega-column">
              <h4>Footwear</h4>
              <p>Booties</p>
              <p>Shoes</p>
            </div>
          </div>
        )}
      </div>

      {/* BABY FASHION */}
      <div className="category">
        <Link 
          to="/baby"
          className="category-item"
          onClick={(e)=>{
            e.stopPropagation();
            setOpen(prev => !prev);
            setShowAll(false);
          }}
        >
          Baby fashion <FaChevronDown/>
        </Link>

        {open && (
          <div className="mega-dropdown">
            <div className="mega-column">
              <h4>Baby boys clothing</h4>
              <p>T-shirts</p>
              <p>Shirts</p>
              <p>Shorts</p>
            </div>

            <div className="mega-column">
              <h4>Baby girls clothing</h4>
              <p>Dresses</p>
              <p>Frocks</p>
              <p>Leggings</p>
            </div>

            <div className="mega-column">
              <h4>Footwear</h4>
              <p>Booties</p>
              <p>Shoes</p>
            </div>

            <div className="mega-column">
              <h4>Accessories</h4>
              <p>Caps</p>
              <p>Socks</p>
            </div>
          </div>
        )}
      </div>

      <Link className="category-item" to="/toys">Toys</Link>
      <Link className="category-item" to="/footwear">Footwear & Accessories</Link>
      <Link className="category-item" to="/moms">Moms & Baby care</Link>
      <Link className="category-item" to="/furniture">Furniture & Bedding</Link>
      <Link className="category-item" to="/rental">Rental Services</Link>
      <Link className="category-item" to="/offers">Offers</Link>

    </div>

    {/* ✅ LOGIN POPUP */}
    {showLogin && (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999
      }}>

        <div style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          width: "300px",
          textAlign: "center"
        }}>

          <h3>Login</h3>

          <input
            type="text"
            placeholder="Username"
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />

          <input
            type="password"
            placeholder="Password"
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />

          <button
            onClick={() => {
              alert("Login successful ✅");
              setShowLogin(false);
            }}
            style={{
              background: "#ffcc00",
              border: "none",
              padding: "8px 15px",
              borderRadius: "6px",
              marginRight: "10px",
              cursor: "pointer"
            }}
          >
            Login
          </button>

          <button
            onClick={() => setShowLogin(false)}
            style={{
              background: "#ccc",
              border: "none",
              padding: "8px 15px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Close
          </button>

        </div>
      </div>
    )}

    </>
  )
}

export default Navbar;