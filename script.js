gsap.registerPlugin(ScrollTrigger);

// HERO TIMELINE (ADVANCED)
const heroTl = gsap.timeline();
heroTl
  .from(".hero-content h1",{y:40,opacity:0,duration:1})
  .from(".hero-content p",{y:30,opacity:0,duration:0.8},"-=0.5")
  .from(".hero-content .btn",{scale:0.8,opacity:0,duration:0.6});

// STICKY HEADER EFFECT
ScrollTrigger.create({
  start: "top -80",
  onEnter: () => gsap.to(".header",{boxShadow:"0 10px 30px rgba(0,0,0,0.15)"}),
  onLeaveBack: () => gsap.to(".header",{boxShadow:"none"})
});

// SECTION ANIMATIONS
gsap.utils.toArray(".section, .booking-section").forEach(sec=>{
  gsap.from(sec,{
    scrollTrigger:{trigger:sec,start:"top 80%"},
    y:60,
    opacity:0,
    duration:1
  });
});

// BOOKING FORM
function submitBooking(e){
  e.preventDefault();
  const f=e.target;
  const msg=`Hotel Silver Stay Booking 🏨
Name: ${f[0].value}
Phone: ${f[1].value}
Date: ${f[2].value}
Location: ${f[3].value}
Message: ${f[4].value || "None"}`;
  window.open("https://wa.me/919939429446?text="+encodeURIComponent(msg));
  alert("Thank you! Our staff will contact you shortly.");
  f.reset();
}
