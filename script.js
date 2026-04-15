// ==================== PRODUCT DATABASE ====================
let products = [
    { id: 1, name: "Amoxicillin 500mg", category: "antibiotics", price: 2500, stock: 150, icon: "fas fa-capsules", description: "Broad-spectrum antibiotic for bacterial infections" },
    { id: 2, name: "Paracetamol 500mg", category: "painkillers", price: 500, stock: 500, icon: "fas fa-tablets", description: "Fever and pain relief" },
    { id: 3, name: "Vitamin C 1000mg", category: "vitamins", price: 3500, stock: 200, icon: "fas fa-apple-alt", description: "Immune system booster" },
    { id: 4, name: "Ibuprofen 400mg", category: "painkillers", price: 1500, stock: 300, icon: "fas fa-capsules", description: "Anti-inflammatory pain reliever" },
    { id: 5, name: "Metformin 850mg", category: "chronic", price: 2000, stock: 100, icon: "fas fa-heartbeat", description: "Diabetes management" },
    { id: 6, name: "Azithromycin 250mg", category: "antibiotics", price: 4500, stock: 80, icon: "fas fa-capsules", description: "Bacterial infection treatment" },
    { id: 7, name: "Multivitamin Complex", category: "vitamins", price: 8000, stock: 120, icon: "fas fa-leaf", description: "Daily essential vitamins" },
    { id: 8, name: "Lisinopril 10mg", category: "chronic", price: 3000, stock: 90, icon: "fas fa-heart", description: "Blood pressure medication" }
  ];
  
  // ==================== CART ====================
  let cart = JSON.parse(localStorage.getItem('moonlightCart')) || [];
  
  function saveCart() {
    localStorage.setItem('moonlightCart', JSON.stringify(cart));
    updateCartUI();
  }
  
  function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cartItems) {
      if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; padding:2rem;">Your cart is empty</p>';
        cartTotalSpan.textContent = '0 RWF';
        return;
      }
      
      cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>${item.quantity} x ${item.price} RWF</p>
          </div>
          <div class="cart-item-price">${item.quantity * item.price} RWF</div>
          <div class="cart-item-remove" data-id="${item.id}"><i class="fas fa-trash"></i></div>
        </div>
      `).join('');
      
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      cartTotalSpan.textContent = `${total} RWF`;
      
      document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          cart = cart.filter(item => item.id !== id);
          saveCart();
        });
      });
    }
  }
  
  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    showNotification(`Added ${product.name} to cart!`, 'success');
  }
  
  // ==================== RENDER PRODUCTS ====================
  function renderProducts(filterCategory = 'all', searchTerm = '') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    let filtered = products;
    if (filterCategory !== 'all') {
      filtered = filtered.filter(p => p.category === filterCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    grid.innerHTML = filtered.map(product => `
      <div class="product-card" data-id="${product.id}">
        <i class="${product.icon}"></i>
        <h3>${product.name}</h3>
        <div class="product-category">${product.category}</div>
        <div class="product-price">${product.price.toLocaleString()} RWF</div>
        <div class="product-stock">In stock: ${product.stock}</div>
        <button class="add-to-cart" data-id="${product.id}"><i class="fas fa-cart-plus"></i> Add to Cart</button>
      </div>
    `).join('');
    
    document.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = parseInt(btn.dataset.id);
        const product = products.find(p => p.id === id);
        if (product) addToCart(product);
      });
    });
  }
  
  // ==================== SELL FUNCTION ====================
  function sellMedicine(data) {
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    const newProduct = {
      id: newId,
      name: data.name,
      category: data.category,
      price: parseInt(data.price),
      stock: parseInt(data.stock),
      icon: data.icon || 'fas fa-capsules',
      description: data.description
    };
    products.push(newProduct);
    renderProducts();
    showNotification(`"${data.name}" listed for sale!`, 'success');
  }
  
  // ==================== PAYMENT ====================
  let selectedPaymentMethod = null;
  
  function processPayment(amount) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, transactionId: 'TXN-' + Date.now() });
      }, 1500);
    });
  }
  
  // ==================== NOTIFICATION ====================
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i> ${message}`;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: ${type === 'success' ? '#10b981' : '#3b82f6'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      z-index: 2000;
      animation: slideIn 0.3s ease;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  }
  
  // Add animation style
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
  
  // ==================== EVENT LISTENERS ====================
  document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.category);
      });
    });
    
    // Search
    const searchIcon = document.getElementById('searchIcon');
    const searchBar = document.getElementById('searchBar');
    const searchInput = document.getElementById('searchInput');
    const closeSearch = document.getElementById('closeSearch');
    
    if (searchIcon) {
      searchIcon.addEventListener('click', () => searchBar.classList.toggle('active'));
    }
    if (closeSearch) {
      closeSearch.addEventListener('click', () => searchBar.classList.remove('active'));
    }
    if (searchInput) {
      searchInput.addEventListener('input', (e) => renderProducts('all', e.target.value));
    }
    
    // Cart sidebar
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    
    if (cartIcon) cartIcon.addEventListener('click', () => cartSidebar.classList.toggle('active'));
    if (closeCart) closeCart.addEventListener('click', () => cartSidebar.classList.remove('active'));
    
    // Sell Form
    const sellForm = document.getElementById('sellForm');
    if (sellForm) {
      sellForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const medicine = {
          name: document.getElementById('medName').value,
          category: document.getElementById('medCategory').value,
          price: document.getElementById('medPrice').value,
          stock: document.getElementById('medStock').value,
          icon: document.getElementById('medImage').value || 'fas fa-capsules',
          description: document.getElementById('medDesc').value
        };
        if (medicine.name && medicine.category && medicine.price && medicine.stock) {
          sellMedicine(medicine);
          sellForm.reset();
          document.getElementById('sellMessage').innerHTML = '✅ Medicine listed successfully!';
          setTimeout(() => document.getElementById('sellMessage').innerHTML = '', 3000);
        } else {
          alert('Please fill all required fields');
        }
      });
    }
    
    // Checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    const paymentModal = document.getElementById('paymentModal');
    const closeModal = document.getElementById('closeModal');
    const paymentAmount = document.getElementById('paymentAmount');
    const confirmPayment = document.getElementById('confirmPayment');
    
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
          alert('Your cart is empty!');
          return;
        }
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        paymentAmount.textContent = `${total} RWF`;
        paymentModal.classList.add('active');
      });
    }
    
    if (closeModal) closeModal.addEventListener('click', () => paymentModal.classList.remove('active'));
    
    // Payment method selection
    document.querySelectorAll('.payment-method').forEach(method => {
      method.addEventListener('click', () => {
        document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
        method.classList.add('selected');
        selectedPaymentMethod = method.dataset.method;
        const detailsDiv = document.getElementById('paymentDetails');
        if (selectedPaymentMethod === 'mtn') {
          detailsDiv.innerHTML = `<p>Enter MTN Mobile Money number:</p><input type="tel" id="mobileNumber" placeholder="07XX XXX XXX" style="width:100%; padding:0.5rem; border-radius:8px; border:1px solid #e2e8f0;">`;
        } else if (selectedPaymentMethod === 'airtel') {
          detailsDiv.innerHTML = `<p>Enter Airtel Money number:</p><input type="tel" id="mobileNumber" placeholder="07XX XXX XXX" style="width:100%; padding:0.5rem; border-radius:8px; border:1px solid #e2e8f0;">`;
        } else if (selectedPaymentMethod === 'card') {
          detailsDiv.innerHTML = `<p>Card Number: <input type="text" placeholder="4111 1111 1111 1111" style="width:100%; padding:0.5rem; margin:0.5rem 0; border-radius:8px;"></p>
                                  <p>Expiry: <input type="text" placeholder="MM/YY" style="width:48%; padding:0.5rem;"> CVV: <input type="text" placeholder="123" style="width:48%; padding:0.5rem;"></p>`;
        } else {
          detailsDiv.innerHTML = `<p>Bank: Bank of Kigali<br>Account: 1234567890<br>Reference: MOONLIGHT-${Date.now()}</p>`;
        }
      });
    });
    
    if (confirmPayment) {
      confirmPayment.addEventListener('click', async () => {
        if (!selectedPaymentMethod) {
          alert('Please select a payment method');
          return;
        }
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        confirmPayment.disabled = true;
        confirmPayment.textContent = 'Processing...';
        
        const result = await processPayment(total);
        if (result.success) {
          showNotification(`Payment successful! Transaction ID: ${result.transactionId}`, 'success');
          cart = [];
          saveCart();
          paymentModal.classList.remove('active');
          cartSidebar.classList.remove('active');
          alert(`✅ Payment completed!\nAmount: ${total} RWF\nTransaction ID: ${result.transactionId}\nYour order will be delivered within 2 hours.`);
        }
        confirmPayment.disabled = false;
        confirmPayment.textContent = 'Confirm Payment';
      });
    }
    
    // Prescription upload
    const uploadBtn = document.getElementById('uploadBtn');
    const prescriptionFile = document.getElementById('prescriptionFile');
    const uploadArea = document.getElementById('uploadArea');
    const prescriptionPreview = document.getElementById('prescriptionPreview');
    const submitPrescription = document.getElementById('submitPrescription');
    let uploadedFile = null;
    
    if (uploadBtn) uploadBtn.addEventListener('click', () => prescriptionFile.click());
    if (uploadArea) uploadArea.addEventListener('click', () => prescriptionFile.click());
    if (prescriptionFile) {
      prescriptionFile.addEventListener('change', (e) => {
        uploadedFile = e.target.files[0];
        if (uploadedFile) {
          prescriptionPreview.innerHTML = `<p><i class="fas fa-check-circle" style="color:#10b981;"></i> File selected: ${uploadedFile.name}</p>`;
        }
      });
    }
    if (submitPrescription) {
      submitPrescription.addEventListener('click', () => {
        if (uploadedFile) {
          document.getElementById('prescriptionMessage').innerHTML = '✅ Prescription submitted! A pharmacist will contact you within 30 minutes.';
          setTimeout(() => document.getElementById('prescriptionMessage').innerHTML = '', 5000);
          prescriptionFile.value = '';
          prescriptionPreview.innerHTML = '';
          uploadedFile = null;
        } else {
          alert('Please upload a prescription file first');
        }
      });
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Message sent! We\'ll reply within 24 hours.', 'success');
        contactForm.reset();
      });
    }
    
    // Scholarship CV button
    const scholarshipBtn = document.getElementById('scholarshipBtn');
    if (scholarshipBtn) {
      scholarshipBtn.addEventListener('click', () => {
        alert("📄 SCHOLARSHIP CV: 4.0 GPA equivalent • 14 projects • 3 letters of recommendation");
      });
    }
    
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
      });
    }
  });