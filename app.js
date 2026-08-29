// ---------- Collection: cart interactivity (cards are static in HTML) ----------
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

const grid = document.getElementById('lookGrid');
grid.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (!btn) return;
  const name = btn.dataset.name;
  cartCount++;
  cartCountEl.textContent = cartCount;
  btn.textContent = 'Added';
  btn.classList.add('added');
  showToast(`${name} added to your bag`);
  setTimeout(() => { btn.textContent = 'Add to Bag'; btn.classList.remove('added'); }, 1400);
});

// ---------- Mobile menu ----------
const menuToggle = document.getElementById('menuToggle');
const navList = document.querySelector('nav ul');
menuToggle.addEventListener('click', () => {
  const open = navList.style.display === 'flex';
  navList.style.display = open ? 'none' : 'flex';
  navList.style.flexDirection = 'column';
  navList.style.position = 'absolute';
  navList.style.top = '64px';
  navList.style.right = '32px';
  navList.style.background = 'rgba(18,18,18,0.97)';
  navList.style.padding = '20px 26px';
  navList.style.gap = '18px';
  navList.style.borderRadius = '4px';
  navList.style.border = '1px solid rgba(239,233,222,0.12)';
});

// ---------- Contact form (front-end demo only) ----------
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formMsg.textContent = "Thanks — your message is ready to send. Connect this form to an email service to make it live.";
  formMsg.classList.add('show');
  contactForm.reset();
});

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));