import { useState } from "react";


function Forum(){

  const [showPopup,setShowPopup] = useState(false);

  return(
    <div className="forum-page">

      {/* 🔥 TITLE */}
      <button className="join-title">Join Forum</button>

      {/* 🔥 FORUM CARDS */}
      <div className="forum-grid">

        <div className="forum-card">
          <img src="/images/join1.jpg" alt="pregnancy"/>
          <div className="overlay">
            <h3>Pregnancy</h3>
            <p>Join forum to ask or share something</p>
            <button onClick={()=>setShowPopup(true)}>Join</button>
          </div>
        </div>

        <div className="forum-card">
          <img src="/images/join2.jpg" alt="parenting"/>
          <div className="overlay">
            <h3>Parenting</h3>
            <p>Join forum to ask or share something</p>
            <button onClick={()=>setShowPopup(true)}>Join</button>
          </div>
        </div>

        <div className="forum-card">
          <img src="/images/join3.jpg" alt="childcare"/>
          <div className="overlay">
            <h3>Childcare</h3>
            <p>Join forum to ask or share something</p>
            <button onClick={()=>setShowPopup(true)}>Join</button>
          </div>
        </div>

        <div className="forum-card">
          <img src="/images/join4.jpg" alt="review"/>
          <div className="overlay">
            <h3>Product Reviews</h3>
            <p>Join forum to ask or share something</p>
            <button onClick={()=>setShowPopup(true)}>Join</button>
          </div>
        </div>

      </div>

      {/* 🔥 POPUP */}
      {showPopup && (
        <div className="popup">
          <div className="popup-box">

            <h2>Sign in to Join</h2>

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

      {/* 🔥 BLOG SECTION */}
      <div className="blog-section">

        <div className="blog-header">
          <button className="blog-title">Blogs</button>
          <span className="view-more">View more</span>
        </div>

        <div className="blog-grid">

          <div className="blog-card">
            <img src="/images/blog1.jpg" alt="blog1"/>
            <div>
              <h3>The Story of My Rainbow Baby</h3>
              <p>
                What does it mean when I say that my daughter is my ‘Rainbow Baby’? 
                A Rainbow Baby is a baby born after loss...
              </p>
              <button>Read more</button>
            </div>
          </div>

          <div className="blog-card">
            <img src="/images/blog2.jpg" alt="blog2"/>
            <div>
              <h3>Baby Dry Skin: Symptoms, Causes and Treatment</h3>
              <p>
                For a parent, their baby’s health is of utmost importance...
              </p>
              <button>Read more</button>
            </div>
          </div>

          <div className="blog-card">
            <img src="/images/blog3.jpg" alt="blog3"/>
            <div>
              <h3>Raisins for babies- Health benefits and risks</h3>
              <p>
                Many of us love raisins... natural source of minerals...
              </p>
              <button>Read more</button>
            </div>
          </div>

          <div className="blog-card">
            <img src="/images/blog4.jpg" alt="blog4"/>
            <div>
              <h3>Hernia in Babies - Types, Causes</h3>
              <p>
                A hernia is a lump that develops under the skin...
              </p>
              <button>Read more</button>
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Forum;