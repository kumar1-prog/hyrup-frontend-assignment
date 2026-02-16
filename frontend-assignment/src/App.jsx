import { useState } from 'react'
import viteLogo from '/vite.svg'
import './index.css'
import Start from './components/start'
import NavgnBar from './components/navgnbar'





function App() {
  

  return (
    <>
   <div className='backgroundGrid'></div>
    <NavgnBar />
    <Start />
    <section className="whySection">
  <h2>Why Choose HYRUP?</h2>
  <p className="whySubtitle">
    Simplifying recruitment with intelligent automation and modern workflows.
  </p>

  <div className="cardContainer">
    <div className="card">
      <h3>Faster Hiring</h3>
      <p>Reduce hiring time with streamlined candidate screening.</p>
    </div>

    <div className="card">
      <h3>Smart Matching</h3>
      <p>AI-driven talent matching based on real performance data.</p>
    </div>

    <div className="card">
      <h3>Data Insights</h3>
      <p>Track recruitment metrics and optimize hiring strategy.</p>
    </div>
  </div>
</section>
<section className="processSection">
  <h2>How It Works</h2>

  <div className="processContainer">

    <div className="processStep">
      <div className="stepNumber">01</div>
      <h3>Post Your Requirement</h3>
      <p>Create your hiring requirement in minutes.</p>
    </div>

    <div className="processStep">
      <div className="stepNumber">02</div>
      <h3>Smart Talent Match</h3>
      <p>Our system matches candidates using intelligent screening.</p>
    </div>

    <div className="processStep">
      <div className="stepNumber">03</div>
      <h3>Hire & Scale</h3>
      <p>Interview, select, and grow your team faster than ever.</p>
    </div>

  </div>
</section>
<section className="testimonialSection">
  <h2>What Our Clients Say</h2>

  <div className="testimonialContainer">

    <div className="testimonialCard">
      <p>
        "HYRUP reduced our hiring time by 40%. The smart matching system is
        incredibly accurate."
      </p>
      <h4>— Founder, Tech Startup</h4>
    </div>

    <div className="testimonialCard">
      <p>
        "The platform is intuitive and saves our HR team countless hours every
        week."
      </p>
      <h4>— HR Manager</h4>
    </div>

    <div className="testimonialCard">
      <p>
        "A game changer for scaling fast-growing teams."
      </p>
      <h4>— COO, SaaS Company</h4>
    </div>

  </div>
</section>
<section className="ctaSection">
  <div className="ctaContent">
    <h2>Ready to Hire Smarter?</h2>
    <p>
      Join HYRUP today and build your dream team faster than ever.
    </p>
    <button className="ctaMainBtn">Get Started Now</button>
  </div>
</section>
<footer className="footer">
  <div className="footerContainer">

    <div className="footerBrand">
      <h3>HYRUP</h3>
      <p>Empowering startups with smarter hiring solutions.</p>
    </div>

    <div className="footerLinks">
      <h4>Quick Links</h4>
      <a href="http://localhost:5173/#">Home</a>
      <a href=" ">About</a>
      <a href=" ">Features</a>
      <a href=" ">Contact</a>
    </div>

    <div className="footerContact">
      <h4>Contact</h4>
      <p>Email: hyrup.career@gmail.com</p>
      <p>Phone: +91 98765 xxxxx</p>
    </div>

  </div>

  <div className="footerBottom">
    © 2026 HYRUP. All rights reserved.
  </div>
</footer>

    </>
  )
}

export default App
