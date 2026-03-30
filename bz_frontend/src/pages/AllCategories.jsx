function AllCategories(){
  return(
    <div style={{padding:"30px"}}>

      {/* TITLE */}
      <h2 style={{marginBottom:"20px"}}>All Categories</h2>

      {/* GRID */}
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(5,1fr)",
        gap:"40px",
        background:"#fff",
        padding:"30px",
        borderRadius:"10px"
      }}>

        {/* COLUMN 1 */}
        <div>
          <h4>New Baby clothing</h4>
          <p>New born onesies & rompers</p>
          <p>New born nightwear & sleepsuits</p>
          <p>New born baby sets & suits</p>
          <p>New born dresses & frocks</p>
          <p>New born leggings & shorts</p>
          <p>New born t-shirts</p>
          <p>New born caps & mittens</p>
        </div>

        {/* COLUMN 2 */}
        <div>
          <h4>Baby boys clothing</h4>
          <p>Baby boys t-shirts</p>
          <p>Baby boys shirts</p>
          <p>Baby boys jeans</p>
          <p>Baby boys shorts</p>
          <p>Baby boys innerwear</p>
          <p>Baby boys socks</p>
        </div>

        {/* COLUMN 3 */}
        <div>
          <h4>Baby girls clothing</h4>
          <p>Baby girls tops</p>
          <p>Baby girls dresses</p>
          <p>Baby girls jeans</p>
          <p>Baby girls leggings</p>
          <p>Baby girls skirts</p>
        </div>

        {/* COLUMN 4 */}
        <div>
          <h4>Footwear</h4>
          <p>Baby booties</p>
          <p>Shoes</p>
          <p>Sandals</p>

          <h4 style={{marginTop:"20px"}}>Accessories</h4>
          <p>Caps</p>
          <p>Socks</p>
        </div>

        {/* COLUMN 5 */}
        <div>
          <h4>Baby care</h4>
          <p>Baby oil</p>
          <p>Baby lotion</p>
          <p>Baby powder</p>
          <p>Baby wipes</p>

          <h4 style={{marginTop:"20px"}}>Health & Safety</h4>
          <p>Thermometer</p>
          <p>Sanitizers</p>
        </div>

      </div>

    </div>
  )
}

export default AllCategories;