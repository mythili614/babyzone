function TopSelling(){

  const items = [
    {
      img: "/images/p8.jpg",
      name: "Cocoon Stroller Mosquito Net & Reversible Handle"
    },
    {
      img: "/images/p6.jpg",
      name: "Comfy Ride Stroller With Reversible Handle"
    },
    {
      img: "/images/cat7.jpg",
      name: "Cute Walk by Babyhug"
    },
    {
      img: "/images/top4.jpg",
      name: "My Fun Dough Jumbo Return Gift Set Tub"
    }
  ];

  return(
    <div className="top-selling">

      <h2>Top selling</h2>

      <div className="top-grid">
        {items.map((item,i)=>(
          <div className="top-card" key={i}>

            <img src={item.img} alt="product"/>

            <div className="top-content">
              <p>{item.name}</p>

              <button>Shop Now</button>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}

export default TopSelling;