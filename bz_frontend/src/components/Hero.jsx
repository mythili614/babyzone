import { useState, useEffect } from "react";

function Hero(){

  const slides = [
    {
      type: "cards",
      images: ["/images/hero1.jpg","/images/hero2.jpg","/images/hero3.jpg"],
      title: "New launch",
      subtitle: "Strollers, car seats & Much more"
    },
    {
      type: "banner",
      leftImg: "/images/cat3.jpg",
      rightImg: "/images/cat6.jpg",
      title: "Baby beds & Accessories"
    }
  ];

  const [index,setIndex] = useState(0);

  const next = () => setIndex((prev)=>(prev+1)%slides.length);
  const prev = () => setIndex((prev)=>(prev===0 ? slides.length-1 : prev-1));

  /* 🔥 AUTO SLIDE ADD */
  useEffect(()=>{
    const interval = setInterval(()=>{
      setIndex((prev)=>(prev+1)%slides.length);
    },3000); // 3 seconds

    return ()=> clearInterval(interval);
  },[]);

  return(
    <div className="hero">

      <div className="hero-container">

        <div className="arrow left-arrow" onClick={prev}>‹</div>

        {slides[index].type === "cards" ? (
          <>
            <div className="hero-images">
              {slides[index].images.map((img,i)=>(
                <img key={i} src={img} alt="hero"/>
              ))}
            </div>

            <div className="hero-content">
              <span className="offer">Flat 30% Off</span>
              <h2>{slides[index].title}</h2>
              <p>{slides[index].subtitle}</p>
              <button className="shop-btn">Shop Now</button>
            </div>
          </>
        ) : (

          <div className="banner-layout">
            <img src={slides[index].leftImg} className="banner-left"/>
            <div className="banner-center">
              <span className="offer">Flat 30% Off</span>
              <h2>{slides[index].title}</h2>
              <button className="shop-btn">Shop Now</button>
            </div>
            <img src={slides[index].rightImg} className="banner-right"/>
          </div>

        )}

        <div className="arrow right-arrow" onClick={next}>›</div>

      </div>

    </div>
  )
}

export default Hero;