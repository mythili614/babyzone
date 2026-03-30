function NewArrivals(){

  const products = [
    {
      img: "/images/p1.jpg",
      name: "Cotton Seersucker Frill Dress",
      price: "₹ 2,099"
    },
    {
      img: "/images/cat7.jpg",
      name: "Cute Walk by Babyhug",
      price: "₹ 936"
    },
    {
      img: "/images/p3.jpg",
      name: "Babyoye Disney",
      price: "₹ 590"
    },
    {
      img: "/images/p4.jpg",
      name: "Bath Squeeze Toys",
      price: "₹ 237"
    },
    {
      img: "/images/p5.jpg",
      name: "Advanced Pant Style Diapers Extra Large (XL)",
      price: "₹ 1,185"
    },
    {
      img: "/images/p6.jpg",
      name: "Comfy Ride Stroller With Reversible Handle",
      price: "₹ 3,180"
    },
    {
      img: "/images/p7.jpg",
      name: "Runway Cabin Stroller in Linen Fabric",
      price: "₹ 9,730"
    },
    {
      img: "/images/p8.jpg",
      name: "Cocoon Stroller Mosquito Net & Reversible Handle",
      price: "₹ 3,190"
    }
  ];

  return(
    <div className="arrivals">

      <h2 className="arr-title">New Arrivals</h2>

      <div className="arr-grid">
        {products.map((item,i)=>(
          <div className="arr-card" key={i}>

            <img src={item.img} alt="product"/>

            <h4>{item.name}</h4>

            <p>MRP: {item.price}</p>

            <button>Buy</button>

          </div>
        ))}
      </div>

    </div>
  )
}

export default NewArrivals;