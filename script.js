/* ────────────────────────────────────────────────────
   SPICE GARDEN — script.js
──────────────────────────────────────────────────── */

// ── NAV SCROLL ──────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── HAMBURGER ───────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ── REVEAL ON SCROLL ─────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ── HERO REVEAL ON LOAD ──────────────────────────────
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 200);
  });
});

// ── COUNTER ANIMATION ────────────────────────────────
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1600;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current);
        if (current >= target) clearInterval(timer);
      }, 16);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ── MENU DATA ────────────────────────────────────────
const menuData = {
  breakfast: [
    { name: 'Crispy Dosa', desc: 'Thin, golden fermented rice crepe served with coconut chutney & sambar', price: '₹80', icon: '🥞', veg: true },
    { name: 'Idly Vada Combo', desc: 'Fluffy steamed idlies and crispy vada with 3 chutneys & hot sambar', price: '₹90', icon: '🍚', veg: true },
    { name: 'Rava Kesari', desc: 'Semolina halwa with saffron, cashews and raisins — temple-style sweet', price: '₹60', icon: '🌼', veg: true },
    { name: 'Masala Oothappam', desc: 'Thick pancake topped with onions, tomatoes, green chillies & coriander', price: '₹110', icon: '🫓', veg: true },
    { name: 'Pongal', desc: 'Creamy rice & lentil porridge cooked with pepper, ginger and ghee', price: '₹75', icon: '🍲', veg: true },
    { name: 'Filter Coffee', desc: 'Traditional South Indian filter coffee served in a stainless steel tumbler', price: '₹40', icon: '☕', veg: true },
  ],
  lunch: [
    { name: 'Banana Leaf Meals', desc: 'Unlimited serving of rice, sambar, rasam, 3 curries, payasam & pickle', price: '₹220', icon: '🍌', veg: true },
    { name: 'Chettinad Chicken Curry', desc: 'Fiery curry made with 22 spices — a Chettinad heirloom recipe', price: '₹280', icon: '🍛', veg: false },
    { name: 'Mutton Kola Urundai', desc: 'Spiced minced mutton balls fried crispy — a Chettinad classic starter', price: '₹320', icon: '🍢', veg: false },
    { name: 'Sambar Vada', desc: 'Crispy lentil doughnuts dunked in aromatic tamarind sambar', price: '₹100', icon: '🍩', veg: true },
    { name: 'Lemon Rice', desc: 'Tempered rice with lemon, mustard seeds, curry leaves and groundnuts', price: '₹130', icon: '🍋', veg: true },
    { name: 'Mango Lassi', desc: 'Thick chilled yogurt blended with Alphonso mango pulp', price: '₹95', icon: '🥭', veg: true },
  ],
  dinner: [
    { name: 'Ghee Roast Dosa', desc: 'Extra-crispy dosa loaded with ghee and served with 3 chutneys', price: '₹150', icon: '🥐', veg: true },
    { name: 'Chicken Biriyani', desc: 'Fragrant basmati rice slow-cooked with whole spices and tender chicken', price: '₹350', icon: '🫕', veg: false },
    { name: 'Prawn Masala', desc: 'Juicy prawns cooked in a thick coconut-tomato masala with coastal spices', price: '₹420', icon: '🦐', veg: false },
    { name: 'Paneer Butter Masala', desc: 'Cottage cheese cubes in rich creamy tomato gravy with fresh cream', price: '₹260', icon: '🧀', veg: true },
    { name: 'Appam & Stew', desc: 'Lacy fermented rice crepes paired with coconut milk vegetable stew', price: '₹180', icon: '🥗', veg: true },
    { name: 'Payasam', desc: 'Traditional vermicelli kheer with cardamom, cashews and rose water', price: '₹120', icon: '🍮', veg: true },
  ],
  beverages: [
    { name: 'Filter Coffee', desc: 'Iconic South Indian decoction with full-cream milk, frothy and strong', price: '₹40', icon: '☕', veg: true },
    { name: 'Nannari Sherbet', desc: 'Refreshing sarsaparilla syrup drink with lemon — a summer classic', price: '₹70', icon: '🍹', veg: true },
    { name: 'Tender Coconut', desc: 'Fresh young coconut with sweet water and soft malai', price: '₹80', icon: '🥥', veg: true },
    { name: 'Mango Lassi', desc: 'Thick chilled yogurt blended with Alphonso mango pulp and cardamom', price: '₹95', icon: '🥭', veg: true },
    { name: 'Rose Milk', desc: 'Chilled full-cream milk blended with rose syrup and condensed milk', price: '₹65', icon: '🌹', veg: true },
    { name: 'Buttermilk', desc: 'Spiced chaas with ginger, curry leaves and green chilli — digestive classic', price: '₹45', icon: '🥛', veg: true },
  ],
};

function renderMenu(cat) {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = '';
  menuData[cat].forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.innerHTML = `
      <div class="menu-card-img">
        ${item.icon}
        <div class="veg-tag ${item.veg ? 'veg' : 'nonveg'}">${item.veg ? '●' : '●'}</div>
      </div>
      <div class="menu-card-body">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="price">${item.price}</span>
          <button class="add-btn" onclick="addToOrder('${item.name}')">+ Order</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Tabs
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.cat);
  });
});
renderMenu('breakfast');

let cart = [];

function addToOrder(name) {
  cart.push(name);
  showToast(`${name} added!`);
}


function placeOrder() {
  const customerName = prompt("Enter your name:");

  fetch("http://localhost:5000/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: customerName,
      items: cart
    })
  })
  .then(res => res.json())
  .then(data => {
    showToast("✅ Order placed successfully!");
    cart = [];
  })
  .catch(err => console.error(err));
}
// ── TOAST ────────────────────────────────────────────
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:2rem; left:50%; transform:translateX(-50%);
    background:var(--gold); color:#0f0c07; padding:0.85rem 2rem;
    border-radius:50px; font-size:0.9rem; font-weight:600;
    z-index:9999; box-shadow:0 8px 28px rgba(0,0,0,0.4);
    animation: toastIn 0.3s ease;
  `;
  const style = document.createElement('style');
  style.textContent = '@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(12px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}';
  document.head.appendChild(style);
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ── TESTIMONIAL SLIDER ───────────────────────────────
let currentReview = 0;
const totalReviews = 3;

function showReview(idx) {
  document.querySelectorAll('.review-card').forEach((c, i) => {
    c.classList.toggle('active', i === idx);
  });
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
  currentReview = idx;
}

document.querySelectorAll('.dot').forEach(dot => {
  dot.addEventListener('click', () => showReview(parseInt(dot.dataset.idx, 10)));
});

setInterval(() => {
  showReview((currentReview + 1) % totalReviews);
}, 5000);

// ── RESERVATION FORM ─────────────────────────────────
reserveForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = {
    name: reserveForm.querySelector('input[type="text"]').value,
    phone: reserveForm.querySelector('input[type="tel"]').value,
    date: reserveForm.querySelector('input[type="date"]').value,
    time: reserveForm.querySelector('input[type="time"]').value,
    guests: reserveForm.querySelectorAll('select')[0].value,
    occasion: reserveForm.querySelectorAll('select')[1].value,
    requests: reserveForm.querySelector('textarea').value
  };

  fetch("http://localhost:5000/reserve", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  })
  .then(res => res.json())
  .then(data => {
    const msg = document.getElementById('formMsg');
    msg.style.color = '#2e7d32';
    msg.textContent = '✅ Reservation saved!';
    reserveForm.reset();
  })
  .catch(err => console.error(err));
});
// ── SMOOTH ACTIVE NAV ────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = a.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--gold)' : '';
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => navObserver.observe(s));
