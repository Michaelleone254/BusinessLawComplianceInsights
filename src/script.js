// ======== SMOOTH SCROLL NAVIGATION ========
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ======== FOUNDER CARD TOGGLE ========
function toggleSummary(card) {
  const summary = card.querySelector('.founder-summary');
  if(summary.style.display === 'block') {
    summary.style.display = 'none';
  } else {
    summary.style.display = 'block';
    summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// ======== SCROLL-TRIGGERED ANIMATIONS ========
const observerOptions = {
  threshold: 0.2
};

const fadeElements = document.querySelectorAll('section, .card, .founder-card');

const fadeInObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('fade-in-visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeElements.forEach(el => fadeInObserver.observe(el));

// ======== BACK TO TOP BUTTON ========
const backTopBtn = document.createElement('div');
backTopBtn.innerHTML = '⬆';
backTopBtn.classList.add('back-to-top');
document.body.appendChild(backTopBtn);

backTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if(window.scrollY > 400){
    backTopBtn.style.opacity = 1;
    backTopBtn.style.pointerEvents = 'auto';
  } else {
    backTopBtn.style.opacity = 0;
    backTopBtn.style.pointerEvents = 'none';
  }
});

// ======== FLOATING CARD HOVER EFFECTS ========
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;
    const centerX = rect.width/2;
    const centerY = rect.height/2;
    const rotateX = ((y - centerY)/centerY)*5; // max 5 deg
    const rotateY = ((x - centerX)/centerX)*5; // max 5 deg
    card.style.transform = `rotateX(${ -rotateX }deg) rotateY(${ rotateY }deg) translateY(-10px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
  });
});

// ======== WHATSAPP AND LINK BUTTON EFFECT ========
const whatsappBtn = document.querySelector('.whatsapp');
whatsappBtn.addEventListener('mouseenter', () => {
  whatsappBtn.style.transform = 'scale(1.15)';
});
whatsappBtn.addEventListener('mouseleave', () => {
  whatsappBtn.style.transform = 'scale(1)';
});

// ======== DYNAMIC FORM SUBMISSION ANIMATION ========
const form = document.querySelector('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const submitBtn = form.querySelector('button');
  submitBtn.innerText = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.innerText = 'Message Sent ✅';
    submitBtn.style.background = 'green';
  }, 1500);

  setTimeout(() => {
    submitBtn.innerText = 'Submit Enquiry';
    submitBtn.style.background = 'var(--primary)';
    submitBtn.disabled = false;
    form.reset();
  }, 4000);
});

// ======== ANIMATION CLASSES ========
// Add CSS classes dynamically
const style = document.createElement('style');
style.innerHTML = `
.fade-in-visible { opacity: 1 !important; transform: translateY(0) !important; transition: all 1s ease-out; }
section, .card, .founder-card { opacity: 0; transform: translateY(40px); }
.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: var(--primary);
  color: var(--white);
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  opacity: 0;
  pointer-events: none;
  transition: all 0.3s ease;
  z-index: 999;
  box-shadow: 0 0.75rem 2rem rgba(0,0,0,0.3);
}
`;
document.head.appendChild(style);

