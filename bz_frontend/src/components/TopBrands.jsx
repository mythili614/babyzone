function TopBrands(){

  const brands = [
    "/images/brand1.jpg",
    "/images/brand2.jpg",
    "/images/brand3.jpg",
    "/images/brand4.jpg",
    "/images/brand6.jpg",
   
  ];

  return(
    <div className="brands">

      <h2>Top Brands</h2>

      <div className="brands-wrapper">

        {/* 🔥 DOUBLE LOOP (important for infinite) */}
        <div className="brands-track">
          {[...brands, ...brands].map((img,i)=>(
            <div className="brand-card" key={i}>
              <img src={img} alt="brand"/>
            </div>
          ))}
        </div>

      </div>

    </div>
  )
}

export default TopBrands;