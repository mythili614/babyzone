function Categories(){

  const data = [
    { img: "/images/cat1.jpg", name: "Boys fashion" },
    { img: "/images/cat2.jpg", name: "Girls fashion" },
    { img: "/images/cat7.jpg", name: "Footwear" },
    { img: "/images/cat6.jpg", name: "Accessories" },
    { img: "/images/cat5.jpg", name: "Toys" },
    { img: "/images/cat3.jpg", name: "Beds" },
  ];

  return(
    <div className="categories">

      <h2 className="cat-title">Categories</h2>

      <div className="cat-container">
        {data.map((item,i)=>(
          <div className="cat-card" key={i}>
            <img src={item.img} alt="cat"/>
            <p>{item.name}</p>
          </div>
        ))}
      </div>

      <hr/>
    </div>
  )
}

export default Categories;