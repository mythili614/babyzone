import MapSection from "../components/MapSection";

function About(){
  return(
    <>

      <div className="about-page">

        <p className="breadcrumb">Home / About</p>

        <h2 className="about-title">About Us</h2>

        <div className="about-container">

          <div className="about-text">

             <h3>Our Mission</h3>
          <p>
            "To empower parents by providing thoughtfully designed, safe, and sustainable baby essentials that make childcare easier and more enjoyable for every family".
            "To be the go-to online store for parents seeking reliable, expertly curated baby products, ensuring peace of mind with every purchase".
            "To offer innovative, high-quality baby gear and apparel that promote infant comfort, safety, and healthy development from day one"
          </p>

          <h3>Our Vision</h3>
          <p>
            "To create a world where every new parent has access to the best resources and products, fostering a generation of healthy, happy, and thriving children".
            "To become the most beloved and trusted global community for parents, known for our commitment to quality, innovation, and family well-being".
            "To revolutionize the way families shop for baby products, setting the standard for sustainability, transparency, and personalized support in the industry".
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div className="about-img">
          <img src="/images/about1.jpg" alt="about"/>
        </div>

        </div>

      </div>

      {/* 🔥 ADD THIS BELOW */}
      <MapSection/>

    </>
  )
}

export default About;