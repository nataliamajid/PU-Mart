// ---------- 1. SAMPLE PRODUCTS ----------

let sampleProducts = [
  { id: 1,  name: "Data Structures Book",   category: "Books",       price: 1200,  condition: "Good",     seller: "Ali Raza",     image: "https://images.pexels.com/photos/6963779/pexels-photo-6963779.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: true },
  { id: 2,  name: "Discrete Math Notes",    category: "Notes",       price: 300,   condition: "Like New", seller: "Sara Khan",    image: "https://images.pexels.com/photos/8586182/pexels-photo-8586182.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: false },
  { id: 3,  name: "Dell Latitude Laptop",   category: "Laptops",     price: 45000, condition: "Good",     seller: "Usman Ahmed",  image: "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: true },
  { id: 4,  name: "Wireless Headphones",    category: "Accessories", price: 2500,  condition: "Like New", seller: "Hina Malik",   image: "https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: true },
  { id: 5,  name: "10000mAh Power Bank",    category: "Power Banks", price: 1800,  condition: "Good",     seller: "Bilal Sheikh", image: "https://images.pexels.com/photos/5208772/pexels-photo-5208772.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: true },
  { id: 6,  name: "Scientific Calculator",  category: "Stationery",  price: 1500,  condition: "New",      seller: "Ayesha Noor",  image: "https://images.pexels.com/photos/36488453/pexels-photo-36488453.jpeg?auto=compress&cs=tinysrgb&w=600",   featured: false },
  { id: 7,  name: "OOP Past Papers Bundle", category: "Notes",       price: 250,   condition: "Good",     seller: "Hamza Tariq",  image: "https://images.pexels.com/photos/6684265/pexels-photo-6684265.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: false },
  { id: 8,  name: "Laptop Charger",         category: "Accessories", price: 2000,  condition: "Used",     seller: "Zainab Ali",   image: "https://images.pexels.com/photos/3921698/pexels-photo-3921698.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: false },
  { id: 9,  name: "Algorithms Textbook",    category: "Books",       price: 1500,  condition: "Like New", seller: "Farhan Iqbal", image: "https://images.pexels.com/photos/7054526/pexels-photo-7054526.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: false },
  { id: 10, name: "Arduino Starter Kit",    category: "Stationery",  price: 3500,  condition: "New",      seller: "Maryam Butt",  image: "https://images.pexels.com/photos/35673128/pexels-photo-35673128.jpeg?auto=compress&cs=tinysrgb&w=600",   featured: false },
  { id: 11, name: "HP Pavilion Laptop",     category: "Laptops",     price: 55000, condition: "Like New", seller: "Daniyal Shah", image: "https://images.pexels.com/photos/1279109/pexels-photo-1279109.jpeg?auto=compress&cs=tinysrgb&w=600",     featured: false },
  { id: 12, name: "20000mAh Power Bank",    category: "Power Banks", price: 3000,  condition: "New",      seller: "Rida Fatima",  image: "https://images.pexels.com/photos/14706040/pexels-photo-14706040.jpeg?auto=compress&cs=tinysrgb&w=600",   featured: false }
];

// A simple purple picture, shown only if a photo link does not load
let noPhoto = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23efe5ff'/%3E%3Ctext x='200' y='160' font-family='Arial' font-size='28' fill='%237b2ff7' text-anchor='middle'%3EPU Mart%3C/text%3E%3C/svg%3E";


// ---------- 2. HELPER FUNCTIONS ----------

// Get sample products + products added from the Sell page
function getAllProducts() {
  let saved = localStorage.getItem("myListings");
  let listings = [];

  if (saved) {
    listings = JSON.parse(saved);
  }

  return sampleProducts.concat(listings);
}

// Find one product using its id
function findProduct(id) {
  let all = getAllProducts();

  for (let i = 0; i < all.length; i++) {
    if (all[i].id == id) {
      return all[i];
    }
  }
  return null;
}

// Choose a default photo for a category
// (used when a seller does not upload their own picture)
function getCategoryImage(category) {
  if (category == "Books") return "https://images.pexels.com/photos/6963779/pexels-photo-6963779.jpeg?auto=compress&cs=tinysrgb&w=600";
  if (category == "Notes") return "https://images.pexels.com/photos/8586182/pexels-photo-8586182.jpeg?auto=compress&cs=tinysrgb&w=600";
  if (category == "Laptops") return "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=600";
  if (category == "Accessories") return "https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg?auto=compress&cs=tinysrgb&w=600";
  if (category == "Power Banks") return "https://images.pexels.com/photos/14706040/pexels-photo-14706040.jpeg?auto=compress&cs=tinysrgb&w=600";
  return "https://images.pexels.com/photos/36488453/pexels-photo-36488453.jpeg?auto=compress&cs=tinysrgb&w=600";
}

// Make the <img> tag for a product
function getPicture(p) {
  let source = p.image;

  // If the product has no picture, use the category photo
  if (!source) {
    source = getCategoryImage(p.category);
  }

  // onerror runs if the picture cannot load: it shows the purple picture instead
  return '<img src="' + source + '" alt="' + p.name + '" onerror="this.onerror=null; this.src=noPhoto">';
}

// Make the HTML for one product card
function makeCard(p) {
  let card = '<div class="product-card">' +
    '<div class="product-img">' + getPicture(p) + '</div>' +
    '<div class="product-info">' +
    '<span class="tag">' + p.category + '</span>' +
    '<h3>' + p.name + '</h3>' +
    '<p class="price">Rs. ' + p.price + '</p>' +
    '<p class="small">Condition: ' + p.condition + '</p>' +
    '<p class="small">Seller: ' + p.seller + '</p>' +
    '<button class="btn btn-orange" onclick="addToCart(' + p.id + ')">Add to Cart</button>' +
    '</div>' +
    '</div>';

  return card;
}

// Show a list of products inside a box (div)
function showProducts(list, boxId) {
  let box = document.getElementById(boxId);
  let html = "";

  if (list.length == 0) {
    html = '<div class="empty-message">No products found.</div>';
  }

  for (let i = 0; i < list.length; i++) {
    html = html + makeCard(list[i]);
  }

  box.innerHTML = html;
}


// ---------- 3. CART FUNCTIONS ----------

// Get the cart from localStorage (the cart is a list of {id, qty})
function getCart() {
  let saved = localStorage.getItem("cart");

  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

// Save the cart in localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Show the number of items in the navbar
function updateCartCount() {
  let cart = getCart();
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].qty;
  }

  let countBox = document.getElementById("cartCount");
  if (countBox) {
    countBox.textContent = total;
  }
}

// Add a product to the cart
function addToCart(id) {
  let cart = getCart();
  let found = false;

  // If the product is already in the cart, increase its quantity
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + 1;
      found = true;
    }
  }

  // Otherwise add it as a new item
  if (found == false) {
    cart.push({ id: id, qty: 1 });
  }

  saveCart(cart);
  updateCartCount();
  alert("Added to cart successfully!");
}

// Show the cart page
function showCart() {
  updateCartCount();

  let cart = getCart();
  let box = document.getElementById("cartBox");
  let html = "";
  let total = 0;

  if (cart.length == 0) {
    html = '<div class="empty-message">Your cart is empty. <a href="products.html">Go shopping!</a></div>';
  }

  for (let i = 0; i < cart.length; i++) {
    let p = findProduct(cart[i].id);

    if (p) {
      let itemTotal = p.price * cart[i].qty;
      total = total + itemTotal;

      html = html + '<div class="cart-item">' +
        '<div class="cart-img">' + getPicture(p) + '</div>' +
        '<div class="cart-details">' +
        '<h3>' + p.name + '</h3>' +
        '<p class="price">Rs. ' + p.price + '</p>' +
        '</div>' +
        '<div class="qty-box">' +
        '<button onclick="changeQuantity(' + p.id + ', -1)">-</button>' +
        '<span>' + cart[i].qty + '</span>' +
        '<button onclick="changeQuantity(' + p.id + ', 1)">+</button>' +
        '</div>' +
        '<p><b>Rs. ' + itemTotal + '</b></p>' +
        '<button class="remove-btn" onclick="removeFromCart(' + p.id + ')">Remove</button>' +
        '</div>';
    }
  }

  box.innerHTML = html;
  document.getElementById("cartTotal").textContent = total;
}

// Increase or decrease the quantity (change is +1 or -1)
function changeQuantity(id, change) {
  let cart = getCart();

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + change;
    }
  }

  // Keep only the items that still have quantity 1 or more
  let newCart = [];
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].qty >= 1) {
      newCart.push(cart[i]);
    }
  }

  saveCart(newCart);
  showCart();
}

// Remove a product from the cart
function removeFromCart(id) {
  let cart = getCart();
  let newCart = [];

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id != id) {
      newCart.push(cart[i]);
    }
  }

  saveCart(newCart);
  showCart();
}

// Checkout button
function checkout() {
  let cart = getCart();

  if (cart.length == 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you! Your order has been placed. Please contact the sellers to collect your items.");
    saveCart([]);
    showCart();
  }
}


// ---------- 4. HOME PAGE ----------

function loadHomePage() {
  updateCartCount();

  let all = getAllProducts();

  // Featured products: only the ones marked featured
  let featured = [];
  for (let i = 0; i < all.length; i++) {
    if (all[i].featured == true) {
      featured.push(all[i]);
    }
  }
  showProducts(featured, "featuredBox");

  // Recently listed: the last 4 products (newest first)
  let recent = all.slice(-4).reverse();
  showProducts(recent, "recentBox");
}

// Clicking a category card: remember the category and open the products page
function goToCategory(name) {
  localStorage.setItem("selectedCategory", name);
  window.location.href = "products.html";
}

// Search from the home page: remember the text and open the products page
function homeSearch() {
  let text = document.getElementById("homeSearchInput").value;
  localStorage.setItem("searchText", text);
  window.location.href = "products.html";
}


// ---------- 5. PRODUCTS PAGE ----------

function loadProductsPage() {
  updateCartCount();

  // If we came from the home page, use the category or search text
  let category = localStorage.getItem("selectedCategory");
  let text = localStorage.getItem("searchText");

  if (category) {
    document.getElementById("categoryFilter").value = category;
  }
  if (text) {
    document.getElementById("searchInput").value = text;
  }

  // Clear them so they are not used again next time
  localStorage.removeItem("selectedCategory");
  localStorage.removeItem("searchText");

  filterProducts();
}

// Show only the products that match the search text and category
function filterProducts() {
  let text = document.getElementById("searchInput").value.toLowerCase();
  let category = document.getElementById("categoryFilter").value;

  let all = getAllProducts();
  let result = [];

  for (let i = 0; i < all.length; i++) {
    let p = all[i];

    let nameMatches = p.name.toLowerCase().includes(text);
    let categoryMatches = (category == "All" || p.category == category);

    if (nameMatches && categoryMatches) {
      result.push(p);
    }
  }

  showProducts(result, "productBox");
  document.getElementById("resultCount").textContent = result.length + " product(s) found";
}


// ---------- 6. SELL PAGE ----------

// Save the new listing in localStorage
function saveListing(newItem) {
  let saved = localStorage.getItem("myListings");
  let listings = [];

  if (saved) {
    listings = JSON.parse(saved);
  }

  listings.push(newItem);
  localStorage.setItem("myListings", JSON.stringify(listings));

  // Show success message and clear the form
  document.getElementById("successMessage").style.display = "block";
  document.getElementById("sellForm").reset();
}

// Runs when the Submit Listing button is clicked
function submitListing(event) {
  event.preventDefault();   // stops the page from reloading

  let category = document.getElementById("itemCategory").value;

  // Make an object with all the product details
  let newItem = {
    id: Date.now(),    // current time gives a unique number
    name: document.getElementById("itemName").value,
    category: category,
    price: document.getElementById("itemPrice").value,
    condition: document.getElementById("itemCondition").value,
    description: document.getElementById("itemDescription").value,
    seller: document.getElementById("sellerName").value,
    contact: document.getElementById("sellerContact").value,
    featured: false,
    image: ""          // empty means: use the category photo
  };

  let file = document.getElementById("itemImage").files[0];

  if (file) {
    // localStorage is small, so we only allow small images
    if (file.size > 300000) {
      alert("Please choose an image smaller than 300 KB.");
      return;
    }

    // Read the image, then save the listing
    let reader = new FileReader();
    reader.onload = function () {
      newItem.image = reader.result;
      saveListing(newItem);
    };
    reader.readAsDataURL(file);
  } else {
    saveListing(newItem);
  }
}


// ---------- 7. CONTACT PAGE ----------

function submitContact(event) {
  event.preventDefault();

  document.getElementById("contactSuccess").style.display = "block";
  document.getElementById("contactForm").reset();
}