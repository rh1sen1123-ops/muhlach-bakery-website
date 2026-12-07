const products = [
    { name: "Classic Cheese Ensaymada", desc: "12 pcs per box", price: 250, cat: "Ensaymadas", img: "https://muhlach.com.ph/uploads/products/BBjsWqlpmu1733370008.webp" },
    { name: "Assorted Ensaymada", desc: "12 pcs per box", price: 300, cat: "Ensaymadas", img: "https://muhlach.com.ph/uploads/products/vtcwBAyQMT1733370017.webp" },
    { name: "Ube Ensaymada", desc: "12 pcs per box", price: 300, cat: "Ensaymadas", img: "https://muhlach.com.ph/uploads/products/YPelCT02G31733370030.webp" },
    { name: "Yema Ensaymada", desc: "12 pcs per box", price: 300, cat: "Ensaymadas", img: "https://muhlach.com.ph/uploads/products/BBjsWqlpmu1733370008.webp" },
    { name: "Chocolate Ensaymada", desc: "12 pcs per box", price: 300, cat: "Ensaymadas", img: "https://muhlach.com.ph/uploads/products/vtcwBAyQMT1733370017.webp" },
    { name: "Macapuno Ensaymada", desc: "12 pcs per box", price: 300, cat: "Ensaymadas", img: "https://muhlach.com.ph/uploads/products/YPelCT02G31733370030.webp" },
    { name: "Malolos Cheese", desc: "", price: 55, cat: "Cheese Rolls", img: "https://muhlach.com.ph/uploads/products/BBjsWqlpmu1733370008.webp" },
    { name: "Signature Cheese Roll Sugar - 6 pcs", desc: "", price: 240, cat: "Cheese Rolls", img: "https://muhlach.com.ph/uploads/products/vtcwBAyQMT1733370017.webp" },
    { name: "American Bread", desc: "", price: 60, cat: "Breads", img: "https://muhlach.com.ph/uploads/products/BBjsWqlpmu1733370008.webp" },
    { name: "Cheese Buns (pack)", desc: "", price: 80, cat: "Breads", img: "https://muhlach.com.ph/uploads/products/vtcwBAyQMT1733370017.webp" },
    { name: "Ham and Egg Sandwich", desc: "", price: 120, cat: "Sandwiches", img: "https://muhlach.com.ph/uploads/products/BBjsWqlpmu1733370008.webp" },
    { name: "Mushroom Soup", desc: "", price: 70, cat: "Savory Meals", img: "https://muhlach.com.ph/uploads/products/vtcwBAyQMT1733370017.webp" },
    { name: "House Fried Chicken with rice - 1 pc", desc: "", price: 150, cat: "Savory Meals", img: "https://muhlach.com.ph/uploads/products/BBjsWqlpmu1733370008.webp" },
    { name: "Cafe Latte", desc: "12 oz. Hot Coffee", price: 99, cat: "Coffee and Beverages", img: "https://muhlach.com.ph/uploads/products/vtcwBAyQMT1733370017.webp" },
    { name: "Classic Pandesal", desc: "", price: 3, cat: "Pandesal", img: "https://muhlach.com.ph/uploads/products/BBjsWqlpmu1733370008.webp" },
    { name: "Spanish Sardines in Corn Oil", desc: "", price: 180, cat: "Bottled Items", img: "https://muhlach.com.ph/uploads/products/vtcwBAyQMT1733370017.webp" },
    { name: "Polvoron", desc: "", price: 120, cat: "Polvoron", img: "https://muhlach.com.ph/uploads/products/BBjsWqlpmu1733370008.webp" }
];
let selected = "All Products";
function renderProducts() { const q = (document.querySelector('#search')?.value || '').toLowerCase(); let list = products.filter(p => (selected === "All Products" || p.cat === selected) && (p.name + " " + p.desc).toLowerCase().includes(q)); const sort = document.querySelector('#sort')?.value; if (sort === "low") list.sort((a, b) => a.price - b.price); if (sort === "high") list.sort((a, b) => b.price - a.price); document.querySelector('#category-title').textContent = selected; document.querySelector('#products').innerHTML = list.map((p, i) => `<article class="product-card"><img src="${p.img}" alt="${p.name}"><h3>${p.name}${p.desc ? " | " + p.desc : ""}</h3><p class="price">₱ ${p.price.toFixed(2)}</p><div class="quantity"><button onclick="changeQty(${i},-1)">−</button><span id="qty-${i}">0</span><button onclick="changeQty(${i},1)">+</button></div><button class="add-button" onclick="addFromList(${i})">ADD TO BASKET</button></article>`).join('') || '<p>No products found.</p>'; window.currentProducts = list; }
window.changeQty = (i, n) => { let el = document.querySelector('#qty-' + i); el.textContent = Math.max(0, (+el.textContent) + n) };
window.addFromList = (i) => { let el = document.querySelector('#qty-' + i), qty = +el.textContent; if (!qty) qty = 1; addToCart(window.currentProducts[i], qty); el.textContent = 0 };
document.querySelectorAll('.category').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('.category').forEach(x => x.classList.remove('active')); b.classList.add('active'); selected = b.dataset.category; renderProducts() })); document.querySelector('#search').addEventListener('input', renderProducts); document.querySelector('#sort').addEventListener('change', renderProducts); renderProducts();