// ===== MENU TOGGLE WITH SMOOTH TRANSITION =====
let MenuItems = document.getElementById("MenuItems");
if (MenuItems) {
  MenuItems.style.maxHeight = "0px";
}

function menutoggle(){
  if(MenuItems){
    if(MenuItems.style.maxHeight == "0px"){
      MenuItems.style.maxHeight = "250px"
    }
    else{
      MenuItems.style.maxHeight = "0px"
    }
  }
}

// Close menu when a link is clicked
if(MenuItems){
  let navLinks = MenuItems.querySelectorAll("a");
  navLinks.forEach(link => {
    link.addEventListener("click", function(){
      MenuItems.style.maxHeight = "0px";
    });
  });
}

// ===== PRODUCT GALLERY PREVIEW =====
let ProductImg = document.getElementById("ProductImg");
let SmallImg = document.getElementsByClassName("small-img");

if(ProductImg && SmallImg.length > 0){
  for(let i = 0; i < SmallImg.length; i++){
    SmallImg[i].onclick = function(){
      ProductImg.style.opacity = "0.7";
      ProductImg.src = SmallImg[i].src;
      setTimeout(() => {
        ProductImg.style.opacity = "1";
      }, 200);
    }
  }
}

// ===== LOGIN/REGISTER FORM TOGGLE =====
let LoginForm = document.getElementById("LoginForm");
let RegForm = document.getElementById("RegForm");
let Indicator = document.getElementById("Indicator");

// Initialize - Show Login Form by default
function initializeFormPage(){
  if(LoginForm && RegForm && Indicator){
    LoginForm.style.transform = "translateX(0px)";
    RegForm.style.transform = "translateX(340px)";
    Indicator.style.transform = "translateX(0px)";
  }
}

function register(){
  if(RegForm && LoginForm && Indicator){
    RegForm.style.transform = "translateX(0px)";
    LoginForm.style.transform = "translateX(-340px)";
    Indicator.style.transform = "translateX(100px)";
  }
}

function login(){
  if(RegForm && LoginForm && Indicator){
    RegForm.style.transform = "translateX(340px)";
    LoginForm.style.transform = "translateX(0px)";
    Indicator.style.transform = "translateX(0px)";
  }
}

function forgotPassword(e){
  e.preventDefault();
  const username = LoginForm?.querySelector("input[type='text']")?.value || "";
  
  if(username.trim()){
    showNotification(`Password reset link sent to your registered email`, "success");
    LoginForm.querySelector("input[type='text']").value = "";
  } else {
    showNotification(`Please enter your username first`, "error");
  }
}

// Initialize form page on load
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', initializeFormPage);
} else {
  initializeFormPage();
}

// ===== FORM SUBMISSION HANDLERS =====
if(LoginForm){
  LoginForm.addEventListener("submit", function(e){
    e.preventDefault();
    const username = this.querySelector("input[type='text']").value;
    const password = this.querySelector("input[type='password']").value;
    
    if(username && password){
      showNotification(`Welcome back, ${username}! 🎉`, "success");
      setTimeout(() => {
        this.reset();
      }, 500);
    }
  });
}

if(RegForm){
  RegForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = this.querySelectorAll("input")[0].value;
    const email = this.querySelector("input[type='email']").value;
    const password = this.querySelector("input[type='password']").value;
    
    if(name && email && password){
      showNotification(`Welcome ${name}! Registration successful. 🎉`, "success");
      setTimeout(() => {
        login(); // Switch to login form after successful registration
        this.reset();
      }, 1000);
    }
  });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = "info"){
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 5px;
    background: ${type === "success" ? "#4CAF50" : type === "error" ? "#f44336" : "#2196F3"};
    color: white;
    z-index: 10000;
    animation: slideIn 0.3s ease-in-out;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-weight: 500;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-in-out";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// ===== ADD TO CART FUNCTIONALITY =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(productName, price){
  const quantity = document.querySelector("input[type='number']")?.value || 1;
  const size = document.querySelector("select")?.value || "One Size";
  
  const product = {
    name: productName,
    price: price,
    quantity: parseInt(quantity),
    size: size,
    id: Date.now()
  };
  
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  showNotification(`${productName} added to cart!`, "success");
  
  // Animate cart icon
  const cartIcon = document.querySelector("img[src*='cart']");
  if(cartIcon){
    cartIcon.style.animation = "cartPulse 0.5s ease-in-out";
    setTimeout(() => {
      cartIcon.style.animation = "";
    }, 500);
  }
}

function removeFromCart(productId){
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  showNotification("Item removed from cart", "info");
  location.reload();
}

// ===== EXPLORE NOW BUTTON =====
function exploreProducts(){
  window.location.href = "products.html";
}

// ===== BUY NOW BUTTON =====
function buyNow(){
  window.location.href = "productsdtls.html";
}

// ===== NAVIGATION LINKS =====
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e){
    const href = this.getAttribute("href");
    if(href === "Home"){
      e.preventDefault();
      window.location.href = "index.html";
    }
    else if(href === "Products"){
      e.preventDefault();
      window.location.href = "products.html";
    }
    else if(href === "Account"){
      e.preventDefault();
      window.location.href = "account.html";
    }
  });
});

// ===== SMOOTH SCROLL FOR INTERNAL LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== PAGINATION BUTTONS =====
document.querySelectorAll(".page-btn span").forEach(btn => {
  btn.addEventListener("click", function(){
    document.querySelectorAll(".page-btn span").forEach(b => b.style.background = "");
    this.style.background = "#ff523b";
    this.style.color = "#fff";
    showNotification(`Showing page ${this.textContent}`, "info");
  });
});

// ===== REMOVE LINK FUNCTIONALITY IN CART =====
document.querySelectorAll(".cart-info a").forEach(link => {
  if(link.textContent.trim() === "Remove"){
    link.addEventListener("click", function(e){
      e.preventDefault();
      const cartItem = this.closest(".cart-info");
      cartItem.style.animation = "fadeOut 0.3s ease-in-out";
      setTimeout(() => {
        cartItem.closest("tr").style.display = "none";
        showNotification("Item removed from cart", "info");
      }, 300);
    });
  }
});

// ===== PRODUCT FILTERS =====
document.querySelector("select")?.addEventListener("change", function(e){
  if(e.target.textContent.includes("Sort")){
    showNotification(`Sorted by: ${this.value}`, "info");
  }
});

// ===== PRODUCT HOVER ANIMATIONS =====
document.querySelectorAll(".col-4").forEach(product => {
  product.addEventListener("mouseenter", function(){
    this.style.transform = "translateY(-10px) scale(1.02)";
  });
  product.addEventListener("mouseleave", function(){
    this.style.transform = "translateY(0) scale(1)";
  });
});

// ===== CATEGORY CLICK HANDLER =====
document.querySelectorAll(".col-3 img").forEach(category => {
  category.addEventListener("click", function(){
    showNotification("Loading products from this category...", "info");
    setTimeout(() => {
      window.location.href = "products.html";
    }, 500);
  });
});

// ===== FOOTER LINK HANDLERS =====
document.querySelectorAll(".footer-col-1, .footer-col-3, .footer-col-4").forEach(col => {
  col.querySelectorAll("li").forEach(item => {
    item.addEventListener("click", function(){
      showNotification(`Loading: ${this.textContent}`, "info");
    });
  });
});

// ===== PAGE LOAD ANIMATION =====
window.addEventListener("load", function(){
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.opacity = "1";
    document.body.style.transition = "opacity 0.5s ease-in-out";
  }, 100);
});

// ===== QUANTITY UPDATE =====
document.querySelectorAll("input[type='number']").forEach(input => {
  input.addEventListener("change", function(){
    if(this.value < 1) this.value = 1;
    showNotification(`Quantity updated to ${this.value}`, "info");
  });
});

