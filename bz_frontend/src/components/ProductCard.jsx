function ProductCard({img,name,price}){

  return(
    <div className="card">

      <img src={img}/>

      <h4>{name}</h4>

      <p>Price : ₹ {price}</p>

      <p>Age: 0-12m, 3-4y, 4-5</p>

      <div className="btns">
        <button className="buy">Buy Now</button>
        <button className="cart">Add to cart</button>
      </div>

    </div>
  )
}

export default ProductCard;