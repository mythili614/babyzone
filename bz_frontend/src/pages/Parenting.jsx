import { useState } from "react";

function Parenting(){

  const [showPopup,setShowPopup] = useState(false);

  return(
    <div className="parenting-page">

      <p className="breadcrumb">Home / Parenting classes</p>

      <h2>Online Classes</h2>

      {/* 🔥 SLIDER */}
      <div className="slider">
        <div className="slide-track">

          {[...Array(2)].map((_,i)=>(
            <>

              <div className="class-card">
                <img src="/images/join2.jpg"/>
                <h3>Parenting techniques</h3>
                <p>Starts on 30/08/2025 &nbsp; 10 Days</p>
                <button>Join class</button>
              </div>

              <div className="class-card">
                <img src="/images/class2.png"/>
                <h3>Parenting techniques</h3>
                <p>Starts on 02/09/2025 &nbsp; 30 Days</p>
                <button>Join class</button>
              </div>

              <div className="class-card">
                <img src="/images/class3.jpg"/>
                <h3>Child Development</h3>
                <p>Starts on 28/08/2025 &nbsp; 10 Days</p>
                <button>Join class</button>
              </div>

              <div className="class-card">
                <img src="/images/class4.jpg"/>
                <h3>Discipline</h3>
                <p>Starts on 29/08/2025 &nbsp; 10 Days</p>
                <button>Join class</button>
              </div>

            </>
          ))}

        </div>
      </div>

      {/* 🔥 WORKSHOP SECTION */}
      <h2 className="work-title">Workshops</h2>

      <div className="workshop-grid">

        <div className="work-card">
          <img src="/images/w1.jpg"/>
          <h3>Child care</h3>
          <p>Conducted by James doe</p>
          <p>Senior Doctor</p>
          <p>Wed, 28 Aug, 2025</p>
          <p>Time: 10.00 Am - 1.00Pm</p>
          <button onClick={()=>setShowPopup(true)}>Register</button>
        </div>

        <div className="work-card">
          <img src="/images/w2.jpg"/>
          <h3>First step with baby</h3>
          <p>Conducted by James doe</p>
          <p>Senior Doctor</p>
          <p>Wed, 28 Aug, 2025</p>
          <p>Time: 10.00 Am - 1.00Pm</p>
          <button onClick={()=>setShowPopup(true)}>Register</button>
        </div>

        <div className="work-card">
          <img src="/images/w3.jpg"/>
          <h3>The Art of Baby Handling</h3>
          <p>Conducted by James doe</p>
          <p>Senior Doctor</p>
          <p>Wed, 28 Aug, 2025</p>
          <p>Time: 10.00 Am - 1.00Pm</p>
          <button onClick={()=>setShowPopup(true)}>Register</button>
        </div>

      </div>

      {/* 🔥 CTA SECTION */}
      <div className="cta-box">
        <div>
          <h3>Free sign In to Join classes and Workshop now</h3>
          <button onClick={()=>setShowPopup(true)}>Register</button>
        </div>
        <img src="/images/baby-round.jpg"/>
      </div>

      {/* 🔥 POPUP */}
      {showPopup && (
        <div className="popup">
          <div className="popup-box">

            <h2>Sign in to register</h2>

            <label>Name</label>
            <input placeholder="Your Name"/>

            <label>Email</label>
            <input placeholder="Email Id"/>

            <label>Password</label>
            <input type="password" placeholder="Password"/>

            <p className="forgot">Forget password?</p>

            <div className="popup-btns">
              <button className="back" onClick={()=>setShowPopup(false)}>Back</button>
              <button className="register">Register</button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default Parenting;