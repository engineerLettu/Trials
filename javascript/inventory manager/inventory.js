
let products = [
    // stationery
    { name: "Notebook", category: "stationery", price: 5.49, quantity: 120, status: "in stock" },
    { name: "Gel Pens (Pack of 10)", category: "stationery", price: 7.99, quantity: 0, status: "out" },
    { name: "Sticky Notes", category: "stationery", price: 3.25, quantity: 4, status: "low" },
    { name: "Desk Organiser", category: "stationery", price: 14.99, quantity: 35, status: "in stock" },

    // kitchen
    { name: "Coffee Mug", category: "kitchen", price: 9.99, quantity: 75, status: "in stock" },
    { name: "Water Bottle", category: "kitchen", price: 15.0, quantity: 60, status: "in stock" },
    { name: "Blender", category: "kitchen", price: 79.99, quantity: 2, status: "low" },
    { name: "Electric Kettle", category: "kitchen", price: 34.5, quantity: 0, status: "out" },

    // home
    { name: "Desk Lamp", category: "home", price: 22.75, quantity: 30, status: "in stock" },
    { name: "Throw Pillow", category: "home", price: 18.5, quantity: 12, status: "in stock" },
    { name: "Wall Clock", category: "home", price: 27.99, quantity: 5, status: "low" },
    { name: "Scented Candle", category: "home", price: 11.0, quantity: 0, status: "out" },

    // electronics
    { name: "Wireless Mouse", category: "electronics", price: 25.99, quantity: 40, status: "in stock" },
    { name: "Phone Charger", category: "electronics", price: 19.99, quantity: 50, status: "in stock" },
    { name: "Bluetooth Speaker", category: "electronics", price: 45.0, quantity: 3, status: "low" },
    { name: "Webcam HD", category: "electronics", price: 54.99, quantity: 0, status: "out" },

    // furniture
    { name: "Office Chair", category: "furniture", price: 149.99, quantity: 8, status: "in stock" },
    { name: "Standing Desk", category: "furniture", price: 349.0, quantity: 1, status: "low" },
    { name: "Bookshelf", category: "furniture", price: 119.0, quantity: 0, status: "out" },
    { name: "Side Table", category: "furniture", price: 64.5, quantity: 14, status: "in stock" },
].map(product => ({ id: crypto.randomUUID(), ...product }));

const searchWord = document.getElementById("search");
const searchButton = document.getElementById("search-button");
const categoryInput = document.getElementById("category");
const statusInput = document.getElementById("status");
const displayItems = document.getElementById("display-items");


searchButton.addEventListener("click", () => {
  const term = searchWord.value.toLowerCase().trim();
  const category = categoryInput.value.toLowerCase().trim();
  const status = statusInput.value.toLowerCase().trim();

  const results = products.filter(p => {
    const matchesText     = p.name.toLowerCase().includes(term);      // part of the name, any case
    const matchesCategory = category === "" || p.category === category; // "" means All
    const matchesStatus   = status === "" || p.status === status;       // "" means All
    return matchesText && matchesCategory && matchesStatus;           // must pass all three
  });

  displayItems.textContent = "";                // clear old results once

  if (results.length === 0) {                   // check the array's length
    displayItems.textContent = "No products found";   // show it on the page
    return;                                     // stop here
  }

  results.forEach(product => {
    const p = document.createElement("p");
    p.textContent = `${product.name} | ${product.category} | GH₵${product.price.toFixed(2)} | Qty: ${product.quantity} | ${product.status} `;
    displayItems.append(p);
  });
});

// Adding a product
const addProductBtn = document.getElementById("addProduct");
const form = document.getElementById("addProductForm");
const dialog = document.getElementById("dialog");
const closeBtn = document.getElementById("closeButton");
const submitBtn = document.getElementById("submitProduct");

addProductBtn.addEventListener("click", () =>{
   form.hidden = !form.hidden;
    dialog.showModal();
})

submitBtn.addEventListener("click", () => {
    Object.entries();
    const formData = new FormData(form);
    console.log(formData);
})

closeBtn.addEventListener("click", (e) => {
   e.preventDefault();

   form.reset();

   dialog.close();
})

