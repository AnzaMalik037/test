
// In-memory storage
let products = [];
let dealers = [];
let sales = [];
let orders = [];

// Toggle sidebar on mobile
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('show');
}

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('sidebar');
    const toggler = document.querySelector('.navbar-toggler');
    if (window.innerWidth < 768 && sidebar.classList.contains('show')) {
        if (!sidebar.contains(event.target) && !toggler.contains(event.target)) {
            sidebar.classList.remove('show');
        }
    }
});

// Navigation
function showModule(moduleId) {
    document.querySelectorAll('.module-section').forEach(m => m.classList.remove('active'));
    document.getElementById(moduleId).classList.add('active');
    document.querySelectorAll('.sidebar a').forEach(a => a.classList.remove('active'));
    event.target.classList.add('active');
    
    // Close sidebar on mobile after selection
    if (window.innerWidth < 768) {
        document.getElementById('sidebar').classList.remove('show');
    }
}

// Product functions
function showAddProductForm() {
    document.getElementById('addProductForm').style.display = 'block';
}

function hideAddProductForm() {
    document.getElementById('addProductForm').style.display = 'none';
    document.getElementById('productForm').reset();
}

document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const product = {
        id: Date.now(),
        name: document.getElementById('productName').value,
        sku: document.getElementById('productSKU').value,
        purchasePrice: parseFloat(document.getElementById('purchasePrice').value),
        salePrice: parseFloat(document.getElementById('salePrice').value),
        stock: parseInt(document.getElementById('initialStock').value)
    };
    products.push(product);
    hideAddProductForm();
    renderProducts();
});

function renderProducts() {
    const tbody = document.getElementById('productList');
    tbody.innerHTML = products.map(p => `
        <tr>
            <td>${p.sku}</td>
            <td>${p.name}</td>
            <td>Rs. ${p.purchasePrice}</td>
            <td>Rs. ${p.salePrice}</td>
            <td>${p.stock}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editProduct(${p.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct(${p.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    renderProducts();
}

// Dealer functions
function showAddDealerForm() {
    document.getElementById('addDealerForm').style.display = 'block';
}

function hideAddDealerForm() {
    document.getElementById('addDealerForm').style.display = 'none';
    document.getElementById('dealerForm').reset();
}

document.getElementById('dealerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const dealer = {
        id: Date.now(),
        name: document.getElementById('dealerName').value,
        phone: document.getElementById('dealerPhone').value,
        address: document.getElementById('dealerAddress').value,
        area: document.getElementById('dealerArea').value,
        creditLimit: parseFloat(document.getElementById('creditLimit').value),
        type: document.getElementById('dealerType').value,
        salesman: document.getElementById('dealerSalesman').value
    };
    dealers.push(dealer);
    hideAddDealerForm();
    renderDealers();
});

function renderDealers() {
    const tbody = document.getElementById('dealerList');
    tbody.innerHTML = dealers.map(d => `
        <tr>
            <td>${d.name}</td>
            <td>${d.phone}</td>
            <td>${d.area}</td>
            <td>Rs. ${d.creditLimit}</td>
            <td>${d.type}</td>
            <td>${d.salesman}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editDealer(${d.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteDealer(${d.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function deleteDealer(id) {
    dealers = dealers.filter(d => d.id !== id);
    renderDealers();
}

// Placeholder functions
function showAddSaleForm() { alert('Sale form would open here'); }
function showAddOrderForm() { alert('Order form would open here'); }
function filterOrders(status) { alert('Filter orders: ' + status); }
function generateInvoice() { alert('Invoice generation would open here'); }
function generateCashSlip() { alert('Cash slip generation would open here'); }
function showAddBankForm() { alert('Bank account form would open here'); }
function generateReport(type) { alert('Generate ' + type + ' report'); }
function editProduct(id) { alert('Edit product: ' + id); }
function editDealer(id) { alert('Edit dealer: ' + id); }

// Initialize
renderProducts();
renderDealers();