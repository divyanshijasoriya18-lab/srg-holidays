import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, CarFront, CheckCircle2, ChevronDown, Clock3, Facebook, Instagram, MapPin, Menu, Phone, ShieldCheck, Star, Users, X, Mail, Route, Headphones, Plane, BriefcaseBusiness, BadgeCheck } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const cities = [
  ["Delhi", "Capital stories, endless possibilities", "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=85"],
  ["Jaipur", "The pink city awaits", "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=85"],
  ["Mumbai", "The city that never slows down", "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=85"],
  ["Udaipur", "A little romance by the lakes", "https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=900&q=85"],
  ["Agra", "Make memories by the Taj", "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=85"],
  ["Jodhpur", "Discover the blue city", "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85"]
];
const faqs = [
  ["How do I book a cab with SRG Holidays?", "Fill in your pickup, destination, travel date and contact details in the booking form. Our team will contact you to confirm availability and fare."],
  ["Can I book an outstation one-way cab?", "Yes. You can request one-way, round-trip and local rental trips. Select your trip type in the booking form."],
  ["Are airport transfers available?", "Yes, airport pickup and drop requests are welcome. Please add your flight or timing details in the notes field."],
  ["How will I receive booking confirmation?", "After submitting your request, you will see a confirmation message. Our team will contact you on the mobile number you provide."],
  ["Can I request a specific type of car?", "Yes. Choose your preferred cab category in the form. The final vehicle is subject to availability and confirmation."]
];
const services = [
  [Plane, "Airport Transfers", "On-time pickups and drop-offs for smooth airport journeys."],
  [Route, "Outstation Trips", "Comfortable one-way and round-trip travel between cities."],
  [CarFront, "Local Rentals", "Explore your city with flexible hourly and full-day options."],
  [BriefcaseBusiness, "Corporate Travel", "Dependable travel solutions for teams and business visits."]
];
const reviews = [
  ["Aarav Sharma", "Jaipur", "The booking process was simple and the team was helpful throughout. A comfortable trip!"],
  ["Meera Gupta", "Delhi", "Quick response and a smooth journey. I would happily book with SRG Holidays again."],
  ["Rahul Verma", "Udaipur", "A convenient way to plan our family outstation travel. Great experience."]
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [bookingState, setBookingState] = useState({ loading: false, message: "", error: false });
  const [contactState, setContactState] = useState({ loading: false, message: "", error: false });

  async function submitForm(event, endpoint, setState) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setState({ loading: true, message: "", error: false });
    try {
      const response = await fetch(`${API}/api/${endpoint}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Please try again.");
      setState({ loading: false, message: data.message, error: false });
      form.reset();
    } catch (error) {
      setState({ loading: false, message: `${error.message}. Please check that the backend is running.`, error: true });
    }
  }

  const nav = [["Home", "#home"], ["Our Services", "#services"], ["About Us", "#about"], ["Blogs", "#blogs"], ["Contact", "#contact"]];
  return <div>
    <div className="topbar"><div className="container topbar-inner"><span>Travel more. Worry less.</span><div><a href="tel:+919876543210"><Phone size={13}/> +91 98765 43210</a><a href="mailto:hello@srgholidays.com"><Mail size={13}/> hello@srgholidays.com</a></div></div></div>
    <header className="header"><div className="container nav-wrap">
      <a className="brand" href="#home"><span className="brand-mark">SRG</span><span><b>SRG HOLIDAYS</b><small>PVT. LTD.</small></span></a>
      <nav className={mobileOpen ? "nav-links open" : "nav-links"}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}</a>)}</nav>
      <a className="nav-cta" href="#booking">Book a Cab <ArrowUpRight size={16}/></a>
      <button className="menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
    </div></header>

    <main>
      <section className="hero" id="home"><div className="hero-shade"></div><div className="container hero-content">
        <div className="eyebrow light"><span></span> YOUR JOURNEY, OUR PRIORITY</div>
        <h1>Every road has<br/>a <em>story.</em> Let's go.</h1>
        <p>From quick city rides to unforgettable road trips, travel your way with SRG Holidays.</p>
        <div className="hero-actions"><a href="#booking" className="btn btn-gold">Book your ride <ArrowRight size={17}/></a><a href="#services" className="text-link light-link">Explore our services <ArrowUpRight size={16}/></a></div>
        <div className="hero-note"><ShieldCheck size={17}/> Thoughtful travel. Dependable service.</div>
      </div><div className="hero-stamp"><span>GO<br/>YOUR<br/>WAY</span><div className="stamp-ring">SRG HOLIDAYS • SRG HOLIDAYS •</div></div></section>

      <section className="booking-section" id="booking"><div className="container booking-card">
        <div className="booking-heading"><div><div className="eyebrow"><span></span> LET'S PLAN YOUR RIDE</div><h2>Where are you <em>headed?</em></h2><p>Tell us a little about your journey. We'll take it from here.</p></div><div className="booking-icon"><CarFront size={30}/></div></div>
        <form className="booking-form" onSubmit={e => submitForm(e, "bookings", setBookingState)}>
          <label>Your name<input name="name" placeholder="Enter your full name" required /></label>
          <label>Mobile number<input name="phone" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" placeholder="10-digit mobile number" required /></label>
          <label className="wide">Pickup location<div className="input-icon"><MapPin size={17}/><input name="pickup" placeholder="Where should we pick you up?" required /></div></label>
          <label className="wide">Drop location<div className="input-icon"><MapPin size={17}/><input name="drop" placeholder="Where would you like to go?" required /></div></label>
          <label>Travel date<input name="date" type="date" min={new Date().toISOString().slice(0,10)} required /></label>
          <label>Pickup time<input name="time" type="time" required /></label>
          <label>Cab category<select name="cabType" defaultValue="" required><option value="" disabled>Select a cab</option><option>Hatchback</option><option>Sedan</option><option>SUV</option><option>Tempo Traveller</option></select></label>
          <label>Passengers<select name="passengers" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option><option>10</option><option>11</option><option>12</option></select></label>
          <label>Trip type<select name="tripType"><option>One Way</option><option>Round Trip</option><option>Local Rental</option><option>Airport Transfer</option></select></label>
          <label className="wide">Email (optional)<input name="email" type="email" placeholder="you@example.com"/></label>
          <label className="wide">Anything else? (optional)<input name="notes" placeholder="Luggage, flight details or special requests"/></label>
          <div className="form-bottom"><span><ShieldCheck size={15}/> Your details are only used to respond to your request.</span><button className="btn btn-dark" disabled={bookingState.loading}>{bookingState.loading ? "Sending..." : "Request a cab"} <ArrowRight size={17}/></button></div>
          {bookingState.message && <div className={bookingState.error ? "form-message error" : "form-message success"}>{bookingState.error ? null : <CheckCircle2 size={17}/>} {bookingState.message}</div>}
        </form>
      </div></section>

      <section className="section cities-section"><div className="container"><div className="section-head"><div><div className="eyebrow"><span></span> FIND YOUR NEXT DESTINATION</div><h2>Explore cabs in India's<br/><em>top cities.</em></h2></div><a className="arrow-link" href="#booking">Plan a city ride <ArrowUpRight size={17}/></a></div>
        <div className="city-grid">{cities.map(([city, tagline, image], i) => <a className="city-card" href="#booking" key={city} style={{backgroundImage:`linear-gradient(0deg, rgba(7,24,22,.82), transparent 75%), url("${image}")`}}><span className="city-number">0{i+1}</span><div><h3>{city}</h3><p>{tagline}</p></div><span className="city-arrow"><ArrowUpRight size={18}/></span></a>)}</div>
      </div></section>

      <section className="services-section section" id="services"><div className="container"><div className="center-head"><div className="eyebrow"><span></span> HOW WE HELP YOU MOVE</div><h2>Travel made <em>easy.</em></h2><p>Whether it's a quick transfer or a long-awaited getaway, we've got a ride for that.</p></div><div className="service-grid">{services.map(([Icon,title,desc],i)=><article className="service-card" key={title}><div className="service-top"><span>0{i+1}</span><Icon size={26}/></div><h3>{title}</h3><p>{desc}</p><a href="#booking">Know more <ArrowUpRight size={15}/></a></article>)}</div></div></section>

      <section className="about-section section" id="about"><div className="container about-grid"><div className="about-photo"><img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85" alt="Scenic mountain road trip"/><div className="photo-tag"><span>THE JOURNEY</span><b>Matters as much<br/>as the destination.</b></div></div><div className="about-copy"><div className="eyebrow"><span></span> A LITTLE ABOUT US</div><h2>Good journeys<br/>begin with <em>good people.</em></h2><p className="lead">At SRG Holidays Pvt. Ltd., we believe every journey should feel comfortable, convenient and worth remembering.</p><p>We're here to make getting there simpler — with a thoughtful booking experience and travel options for city rides, airport transfers and outstation journeys. Tell us where you want to go, and we'll help you plan the ride.</p><div className="promise-list"><div><BadgeCheck/><span><b>Care in every detail</b><small>We put your travel needs first.</small></span></div><div><Headphones/><span><b>Here to help</b><small>A team ready to assist with your request.</small></span></div></div><a href="#contact" className="btn btn-dark">Get to know us <ArrowRight size={17}/></a></div></div></section>

      <section className="reviews-section section"><div className="container"><div className="section-head"><div><div className="eyebrow light"><span></span> KIND WORDS, GOOD MILES</div><h2>Journeys worth<br/><em>talking about.</em></h2></div><div className="review-side">We love helping people get where they're going. Here's what a few travellers have to say.</div></div><div className="review-grid">{reviews.map((r,i)=><article className="review-card" key={r[0]}><div className="stars">{[1,2,3,4,5].map(n=><Star key={n} size={15} fill="currentColor"/>)}</div><p>“{r[2]}”</p><div className="review-person"><span>{r[0].split(" ").map(x=>x[0]).join("")}</span><div><b>{r[0]}</b><small>{r[1]}</small></div></div></article>)}</div><p className="demo-note">Sample review content — replace with verified customer feedback before publishing.</p></div></section>

      <section className="blog-section section" id="blogs"><div className="container"><div className="section-head"><div><div className="eyebrow"><span></span> THE SRG JOURNAL</div><h2>Ideas for the <em>open road.</em></h2></div><a className="arrow-link" href="#contact">Have a travel tip? <ArrowUpRight size={17}/></a></div><div className="blog-grid">
        <article className="blog-card"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85" alt="Road winding through hills"/><div className="blog-info"><span>TRAVEL GUIDE · 5 MIN READ</span><h3>How to plan a road trip you'll remember</h3><p>A little planning can make the miles feel effortless. Start with these simple tips.</p><a href="#booking">Plan your trip <ArrowUpRight size={15}/></a></div></article>
        <article className="blog-card"><img src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85" alt="City skyline at dusk"/><div className="blog-info"><span>CITY STORIES · 4 MIN READ</span><h3>See more of a city, one ride at a time</h3><p>Make room for local favourites, unexpected stops and slow explorations.</p><a href="#booking">Explore a city <ArrowUpRight size={15}/></a></div></article>
        <article className="blog-card"><img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=85" alt="Sunlit forest road"/><div className="blog-info"><span>TRAVEL SMART · 3 MIN READ</span><h3>Small things that make every journey better</h3><p>From packing light to leaving on time, thoughtful habits go a long way.</p><a href="#services">Travel smarter <ArrowUpRight size={15}/></a></div></article>
      </div></div></section>

      <section className="faq-section section"><div className="container faq-grid"><div><div className="eyebrow"><span></span> GOOD TO KNOW</div><h2>Questions?<br/><em>We've got answers.</em></h2><p>Need a little more information before you book? Start here, or reach out to our team.</p><a className="arrow-link" href="#contact">Talk to our team <ArrowUpRight size={17}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={faqOpen===i?"faq-item active":"faq-item"} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{q}</span><ChevronDown size={19}/></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></div></section>

      <section className="contact-section section" id="contact"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow light"><span></span> WE'RE JUST A MESSAGE AWAY</div><h2>Let's get you<br/><em>going places.</em></h2><p>Have a question, a special request or a journey in mind? We'd love to hear from you.</p><div className="contact-detail"><span><Phone size={18}/></span><div><small>CALL US</small><b>+91 98765 43210</b></div></div><div className="contact-detail"><span><Mail size={18}/></span><div><small>EMAIL US</small><b>hello@srgholidays.com</b></div></div><div className="contact-detail"><span><Clock3 size={18}/></span><div><small>AVAILABILITY</small><b>Daily · 8:00 AM – 9:00 PM</b></div></div></div>
        <form className="contact-form" onSubmit={e=>submitForm(e,"contact",setContactState)}><h3>Drop us a line.</h3><p>We'll be in touch as soon as we can.</p><label>Your name<input name="name" placeholder="Your name" required/></label><label>Mobile number<input name="phone" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" placeholder="10-digit mobile number" required/></label><label>Email address<input name="email" type="email" placeholder="you@example.com"/></label><label>Your message<textarea name="message" rows="3" placeholder="Tell us how we can help..." required/></label><button className="btn btn-gold" disabled={contactState.loading}>{contactState.loading?"Sending...":"Send message"} <ArrowRight size={17}/></button>{contactState.message&&<div className={contactState.error?"form-message error":"form-message success"}>{contactState.message}</div>}</form></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-main"><div><a className="brand footer-brand" href="#home"><span className="brand-mark">SRG</span><span><b>SRG HOLIDAYS</b><small>PVT. LTD.</small></span></a><p>Making every mile feel a little more meaningful.</p><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram size={17}/></a><a href="#contact" aria-label="Facebook"><Facebook size={17}/></a></div></div><div><h4>Explore</h4><a href="#services">Our services</a><a href="#about">About us</a><a href="#blogs">Travel journal</a><a href="#contact">Get in touch</a></div><div><h4>Popular rides</h4><a href="#booking">Airport transfers</a><a href="#booking">Outstation cabs</a><a href="#booking">Local rentals</a><a href="#booking">Corporate travel</a></div><div><h4>Get in touch</h4><a href="tel:+919876543210">+91 98765 43210</a><a href="mailto:hello@srgholidays.com">hello@srgholidays.com</a><span>India</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SRG Holidays Pvt. Ltd. All rights reserved.</span><span>Made for journeys that matter.</span></div></div></footer>
  </div>;
}
export default App;
