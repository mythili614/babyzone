import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer(){
  return(
    <div className="footer">

      <div className="footer-container">

        {/* LEFT LOGO + ADDRESS */}
        <div className="footer-col">
          <img 
            src="/images/logo1.jpg" 
            alt="logo" 
            className="footer-logo"
          />

          <p>
            4th street, pallavaram,<br/>
            Near bus stand<br/>
            Madurai-234567
          </p>
        </div>

        {/* TOP CATEGORIES */}
        <div className="footer-col">
          <h4>Top categories</h4>
          <p>Baby Fashion</p>
          <p>Toys</p>
          <p>Footwear & Accessories</p>
          <p>Moms & Baby care</p>
          <p>Furniture & Bedding</p>
          <p>Rental services</p>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div className="footer-col">
          <h4>Customer support</h4>
          <p>Help & contact us</p>
          <p>Delivery information</p>
          <p>Track your order</p>
          <p>Returns & exchange</p>
          <p>Promotion Terms & conditions</p>
          <p>Terms & conditions</p>
        </div>

        {/* USEFUL LINKS */}
        <div className="footer-col">
          <h4>Useful Links</h4>
          <p>Store finder</p>
          <p>Sitemap</p>
          <p>Fees and payments policy</p>
        </div>

        {/* ABOUT */}
        <div className="footer-col">
          <h4>About BabyZone</h4>
          <p>Privacy Policy</p>
          <p>Terms & conditions</p>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="footer-col">
          <h4>Social Media</h4>

          <div className="social-icons">
            <FaFacebookF/>
            <FaInstagram/>
            <FaTwitter/>
            <FaYoutube/>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Footer;