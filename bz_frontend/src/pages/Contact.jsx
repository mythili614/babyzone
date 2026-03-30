import { useState } from "react";

function Contact(){

  const [showChat,setShowChat] = useState(false);

  return(
    <div className="contact-page">

      {/* LEFT */}
      <div className="contact-left">

        <h2>Reach us</h2>

        <div className="contact-box">
          📞 +123-456-7890 <br/>
          ✉️ support@babyzone.com
        </div>

        <div className="contact-box">
          🚚 Track order & Cancel order
        </div>

        <div className="contact-box">
          💰 Exchange and refund policy
        </div>

        <button 
          className="live-btn"
          onClick={()=>setShowChat(true)}
        >
          Live Chat
        </button>

      </div>

      {/* RIGHT */}
      <div className="contact-right">

        <h2>Contact Form</h2>

        <div className="form-box">

          <label>Name</label>
          <input placeholder="Your Name"/>

          <label>Email</label>
          <input placeholder="Email Id"/>

          <label>Phone Number</label>
          <input placeholder="Phone Number"/>

          <label>Queries</label>
          <textarea placeholder="Your Message..."></textarea>

          <button className="send-btn">Send</button>

        </div>

      </div>

      {/* 🔥 CHAT POPUP */}
      {showChat && (
        <div className="chat-popup">

          <div className="chat-box">

            <div className="chat-header">
              Messages are end-to-end encrypted
              <span onClick={()=>setShowChat(false)}>✖</span>
            </div>

            <div className="chat-body">
              <p>Start asking what do you think!</p>

              <button className="hello-btn">Hello !</button>

              <div className="chat-input">
                <input placeholder="Type message..."/>
                <button>➤</button>
              </div>
            </div>

          </div>

        </div>
            
      )}

    






{/* FAQ SECTION */}
<div className="faq-section">

  <h2>FAQ’s</h2>

  <div className="faq-item">
    <h4>Where are the offices of BabyZone located?</h4>
    <p>
      Currently our office is located in Madurai while the orders are shipped from our warehouses located across India.
    </p>
  </div>

  <div className="faq-item">
    <h4>How do I know my order has been confirmed?</h4>
    <p>
      After checking out during the payment process, you will get a confirmation that your payment has been processed successfully. 
      You will also get a mail and SMS confirming the order.
    </p>
  </div>

  <div className="faq-item">
    <h4>Are there any other hidden charges like Octroi or Entry tax?</h4>
    <p>
      You will get the final price during checkout. Our prices are all inclusive.
    </p>
  </div>

  <div className="faq-item">
    <h4>How long will it take to receive my orders?</h4>
    <p>
      Delivery usually takes 3-4 business days. Remote areas may take longer depending on location.
    </p>
  </div>

  <div className="faq-item">
    <h4>Will my GST amount be refunded on cancellation?</h4>
    <p>
      Yes. GST amount will be refunded to the original payment method.
    </p>
  </div>

</div>
</div>
  )
}

export default Contact;