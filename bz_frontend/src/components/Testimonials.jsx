function Testimonials(){

  const data = [
    {
      name: "Bosky",
      img: "/images/test1.jpg",
      text: "Very fast service and products are genuine..Definitely I am satisfied !"
    },
    {
      name: "Tulip",
      img: "/images/test2.jpg",
      text: "Amazing products. Reasonable prices. Gr8 customer service. Cheers !!!!!"
    },
    {
      name: "Deepa",
      img: "/images/test3.jpg",
      text: "Great range of products right from new-born essentials ... Excellent product quality and delivery"
    },
    {
      name: "Moshin",
      img: "/images/test4.jpg",
      text: "Great site for baby product, i m shopping here since 2012. The quality of product and services is never changed. Keep it up"
    }
  ];

  return(
    <div className="testimonials">

      <h2>Our happy customer</h2>

      <div className="test-grid">
        {data.map((item,i)=>(
          <div className="test-card" key={i}>

            {/* IMAGE */}
            <div className="test-img">
              <img src={item.img} alt="user"/>
            </div>

            {/* NAME */}
            <h3>{item.name}</h3>

            {/* STARS */}
            <div className="stars">
              ⭐⭐⭐⭐⭐
            </div>

            {/* TEXT */}
            <p>{item.text}</p>

            {/* LIKE / DISLIKE */}
            <div className="actions">
              👎 0
              👍 5
            </div>

          </div>
        ))}
      </div>

      {/* BUTTON */}
      <div className="view-btn">
        <button>View More</button>
      </div>

    </div>
  )
}

export default Testimonials;