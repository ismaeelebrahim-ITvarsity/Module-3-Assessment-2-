const categories = {
  Starters: [
    { name: "Garlic Bread", price: 35, size: "2 slices", img: "images/garlic bread.jpg", desc: "Freshly baked bread topped with garlic butter." },
    { name: "Spring Rolls", price: 45, size: "4 rolls", img: "images/spring rolls.jpg", desc: "Crispy rolls filled with vegetables." },
    { name: "Soup of the Day", price: 40, size: "1 bowl", img: "images/soup.jpg", desc: "Ask your server for today's soup selection." }
  ],
  Mains: [
    { name: "Beef Burger", price: 90, size: "200g patty", img: "images/burger.jpg", desc: "Juicy beef burger with lettuce and tomato." },
    { name: "Chicken Alfredo", price: 110, size: "Large bowl", img: "images/alfredo.jpg", desc: "Creamy pasta with grilled chicken." },
    { name: "Vegetarian Pizza", price: 85, size: "Medium", img: "images/pizza.jpg", desc: "Classic pizza with tomato, basil, and mozzarella." }
  ],
  Desserts: [
    { name: "Chocolate Cake", price: 50, size: "Slice", img: "images/cake.webp", desc: "Rich and moist chocolate cake." },
    { name: "Ice Cream Sundae", price: 45, size: "Bowl", img: "images/sundae.jpg", desc: "Vanilla ice cream with chocolate syrup." },
    { name: "Cheesecake", price: 55, size: "Slice", img: "images/cheesecake.jpg", desc: "Creamy cheesecake with a biscuit base." }
  ],
  Drinks: [
    { name: "Coke", price: 20, size: "330ml", img: "images/coke.jpg", desc: "Refreshing soft drink." },
    { name: "Orange Juice", price: 25, size: "350ml", img: "images/orangecjuice.jpg", desc: "Freshly squeezed orange juice." },
    { name: "Latte", price: 30, size: "Medium cup", img: "images/latte.jpeg", desc: "Creamy coffee with steamed milk." }
  ]
};

const extrasList = [
  { name: "Chips", price: 20, icon: '<i class="fas fa-cookie-bite"></i>' },
  { name: "Extra Cheese", price: 15, icon: '<i class="fas fa-cheese"></i>' },
  { name: "Mushrooms", price: 10, icon: '<i class="fas fa-leaf"></i>' },
  { name: "Pineapple", price: 8, icon: '<i class="fas fa-apple-alt"></i>' }
];

const app = document.getElementById("app");
const homeBtn = document.getElementById("homeBtn");
const contactBtn = document.getElementById("contactBtn");

// Show categories
function showCategories() {
  app.innerHTML = `<h2>Choose a category</h2>` +
    Object.keys(categories).map(cat => {
      let icon = "";
      if (cat === "Starters") icon = '<i class="fas fa-seedling"></i>';
      if (cat === "Mains") icon = '<i class="fas fa-utensils"></i>';
      if (cat === "Desserts") icon = '<i class="fas fa-ice-cream"></i>';
      if (cat === "Drinks") icon = '<i class="fas fa-glass-martini-alt"></i>';
      return `<div class="category" onclick="showItems('${cat}')">${icon} ${cat}</div>`;
    }).join('');
}

// Show items in category
function showItems(category) {
  app.innerHTML = `
    <button class="back" onclick="showCategories()"><i class="fas fa-arrow-left"></i> Back</button>
    <h2>${category}</h2>
    <div class="category-items">
      ${categories[category].map((item, idx) => `
        <div class="item" onclick="showItemDetail('${category}', ${idx})">
          ${item.name} - R${item.price}
        </div>
      `).join('')}
    </div>
  `;
}

// Show item detail
function showItemDetail(category, index) {
  const item = categories[category][index];
  app.innerHTML = `
    <button class="back" onclick="showItems('${category}')"><i class="fas fa-arrow-left"></i> Back</button>
    <div class="item-detail">
      <h2>${item.name}</h2>
      <img src="${item.img}" alt="${item.name}">
      <p><strong>Price:</strong> R${item.price}</p>
      <p><strong>Serving size:</strong> ${item.size}</p>
      <p>${item.desc}</p>
      <form onsubmit="placeOrder(event, '${item.name}', ${item.price})">
        <h3>Extras</h3>
        <ul>
          ${extrasList.map(extra =>
            `<li><label><input type="checkbox" value="${extra.name}" data-price="${extra.price}"> ${extra.icon} ${extra.name} (+R${extra.price})</label></li>`
          ).join('')}
        </ul>
        <label>Quantity: <input type="number" name="qty" min="1" value="1"></label>
        <label>Special requests:<br><textarea name="notes"></textarea></label>
        <button type="submit" class="place-order"><i class="fas fa-shopping-cart"></i> Place Order</button>
      </form>
    </div>
  `;
}

// Place order
function placeOrder(event, itemName, basePrice) {
  event.preventDefault();
  const form = event.target;
  const extras = Array.from(form.querySelectorAll("input[type=checkbox]:checked")).map(cb => ({
    name: cb.value,
    price: parseInt(cb.dataset.price)
  }));
  const qty = parseInt(form.qty.value);
  const notes = form.notes.value;
  const extrasTotal = extras.reduce((sum, e) => sum + e.price, 0);
  const total = (basePrice + extrasTotal) * qty;
  sessionStorage.setItem("order", JSON.stringify({ itemName, basePrice, extras, qty, notes, total }));
  showThankYou();
}

// Thank you page
function showThankYou() {
  const order = JSON.parse(sessionStorage.getItem("order"));
  if (!order) { showCategories(); return; }
  app.innerHTML = `
    <h2>Thank you for your order!</h2>
    <p>You ordered: <strong>${order.qty}x ${order.itemName}</strong></p>
    ${order.extras.length ? `<p>Extras: ${order.extras.map(e => `${e.name} (+R${e.price})`).join(", ")}</p>` : ""}
    ${order.notes ? `<p>Notes: ${order.notes}</p>` : ""}
    <p><strong>Total: R${order.total}</strong></p>
    <button onclick="showCategories()"><i class="fas fa-home"></i> Back to Home</button>
  `;
}

// Contact page
function showContactPage() {
  app.innerHTML = `
    <div class="contact-page">
      <h2>Contact Us</h2>
      <form id="contactForm">
        <label>Name: <input type="text" name="name" required></label>
        <label>Email: <input type="email" name="email" required></label>
        <label>Phone: <input type="tel" name="phone"></label>
        <label>Message:<br><textarea name="message" required></textarea></label>
        <button type="submit"><i class="fas fa-paper-plane"></i> Send Message</button>
      </form>
      <div class="contact-info">
        <h3>Our Info</h3>
        <p><i class="fas fa-map-marker-alt"></i> 123 Main Street, Cape Town</p>
        <p><i class="fas fa-phone"></i> +27 12 345 6789</p>
        <p><i class="fas fa-envelope"></i> info@delhipalace.com</p>
      </div>
    </div>
  `;

  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = contactForm.name.value;
    alert(`Thank you, ${name}! Your message has been sent.`);
    contactForm.reset();
  });
}

// Event listeners
homeBtn.addEventListener("click", showCategories);
contactBtn.addEventListener("click", showContactPage);

// Init
showCategories();
