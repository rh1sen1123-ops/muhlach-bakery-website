const CART_KEY = 'muhlachReplicaCart'; function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]') } catch (e) { return [] } } function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCount() } function addToCart(p, q) { let c = getCart(), found = c.find(x => x.name === p.name); if (found) found.qty += q; else c.push({ ...p, qty: q }); saveCart(c); alert(p.name + ' added to basket'); } function updateCount() { document.querySelectorAll('.cart-count').forEach(e => e.textContent = getCart().reduce((s, p) => s + p.qty, 0)) } updateCount(); document.querySelectorAll('.menu-toggle').forEach(b => b.onclick = () => document.querySelector('.site-header nav')?.classList.toggle('open'));
const cartBox = document.querySelector('#cart-items'); if (cartBox) { function drawCart() { let c = getCart(); cartBox.innerHTML = c.length ? c.map((p, i) => `<div class="cart-row"><img src="${p.img}" alt=""><div><b>${p.name}</b><p>₱ ${p.price.toFixed(2)}</p><button onclick="qtyCart(${i},-1)">−</button> ${p.qty} <button onclick="qtyCart(${i},1)">+</button></div><b class="line-total">₱ ${(p.price * p.qty).toFixed(2)}</b><button onclick="removeCart(${i})">✕</button></div>`).join('') : '<div class="empty">Your basket is empty. <a href="our-products.html">Select more products</a>.</div>'; document.querySelector('#total').textContent = '₱ ' + c.reduce((s, p) => s + p.price * p.qty, 0).toFixed(2); updateCount() } window.qtyCart = (i, n) => { let c = getCart(); c[i].qty += n; if (c[i].qty <= 0) c.splice(i, 1); saveCart(c); drawCart() }; window.removeCart = i => { let c = getCart(); c.splice(i, 1); saveCart(c); drawCart() }; drawCart(); document.querySelector('#checkout').onclick = () => document.querySelector('#checkout-form').classList.toggle('hidden'); document.querySelector('#fulfillment').onchange = e => document.querySelector('#address-label').classList.toggle('hidden', e.target.value !== 'Delivery'); document.querySelector('#place-order').onclick = () => { let c = getCart(); if (!c.length) { alert('Your basket is empty'); return } if (!document.querySelector('#customer').value || !document.querySelector('#phone').value) { alert('Please enter your name and contact number'); return } if (document.querySelector('#fulfillment').value === 'Delivery' && !document.querySelector('#address').value) { alert('Please enter your delivery address'); return } let order = { items: c, customer: document.querySelector('#customer').value, phone: document.querySelector('#phone').value, fulfillment: document.querySelector('#fulfillment').value, address: document.querySelector('#address').value, date: new Date().toISOString() }; let orders = JSON.parse(localStorage.getItem('muhlachDemoOrders') || '[]'); orders.push(order); localStorage.setItem('muhlachDemoOrders', JSON.stringify(orders)); localStorage.removeItem(CART_KEY); document.querySelector('#order-message').textContent = 'Thank you! Your demo order has been placed.'; drawCart(); document.querySelector('#checkout-form').classList.add('hidden') } }

/* ===== STORE LOCATION REGION SWITCHER ===== */

document.addEventListener("DOMContentLoaded", function () {

    const tabs = document.querySelectorAll(".region-tab");
    const panels = document.querySelectorAll(".region-panel");

    function showRegion(region) {

        // Update buttons
        tabs.forEach(function (tab) {
            const isActive = tab.dataset.region === region;

            tab.classList.toggle("active", isActive);
            tab.setAttribute("aria-selected", isActive ? "true" : "false");
            tab.setAttribute("tabindex", isActive ? "0" : "-1");
        });

        // Show only selected outlet box
        panels.forEach(function (panel) {
            const isSelected = panel.dataset.panel === region;

            panel.hidden = !isSelected;
        });
    }

    // Button click
    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            showRegion(tab.dataset.region);
        });
    });

    // Keyboard navigation
    tabs.forEach(function (tab, index) {
        tab.addEventListener("keydown", function (event) {

            let nextIndex = index;

            if (event.key === "ArrowRight") {
                nextIndex = (index + 1) % tabs.length;
            } else if (event.key === "ArrowLeft") {
                nextIndex = (index - 1 + tabs.length) % tabs.length;
            } else {
                return;
            }

            event.preventDefault();

            tabs[nextIndex].focus();
            showRegion(tabs[nextIndex].dataset.region);
        });
    });

    // Default selected region
    showRegion("luzon");

});


document.querySelectorAll(".faq-list details").forEach((faq) => {
    faq.addEventListener("toggle", () => {
        if (faq.open) {
            document.querySelectorAll(".faq-list details").forEach((otherFaq) => {
                if (otherFaq !== faq) {
                    otherFaq.open = false;
                }
            });
        }
    });
});


const faqData = [
    {
        question: "Are the ensaymadas baked daily?",
        answer: "Yes, our products are baked fresh everyday right in our home in Quezon City!"
    },
    {
        question: "How long do the ensaymadas stay fresh?",
        answer: "Our ensaymadas stay fresh for 3 days, but you can make them last longer by storing them in the refrigerator for up to 7 days and in the freezer for up to 6 months."
    },
    {
        question: "Are there other ways to enjoy the ensaymadas?",
        answer: "We recommend heating the ensaymadas in your microwave for 15–30 seconds so you can enjoy them warm and soft."
    },
    {
        question: "What other products do you offer and where can I buy them?",
        answer: "We offer other breads such as pandesal, Spanish bread, coffee buns, as well as Muhlach brand Spanish sardines in our flagship store located in N. Domingo St., Quezon City."
    },
    {
        question: "Where can I find Muhlach Bakery branches?",
        answer: "You can visit our Store Locations page to see our outlets across Luzon, Visayas, and Mindanao."
    },
    {
        question: "How can I contact Muhlach Bakery?",
        answer: "You can visit our Contact Us page to find the available contact information and send us your inquiries."
    },
    {
        question: "Can I check the available products before visiting a store?",
        answer: "Yes! You can browse our Our Products page to explore the products featured on our website. For specific product availability, we recommend contacting your preferred branch directly."
    },
    {
        question: "Where can I learn more about Muhlach Bakery?",
        answer: "Visit our About Us page to discover our history, humble beginnings, and journey through the years."
    }
];

const faqModal = document.getElementById("faqModal");

if (faqModal) {
    const faqQuestion = document.getElementById("faqQuestion");
    const faqAnswer = document.getElementById("faqAnswer");
    const faqClose = document.getElementById("faqClose");

    document.querySelectorAll(".faq-question").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.faq);
            const selectedFaq = faqData[index];

            if (!selectedFaq) return;

            faqQuestion.textContent = selectedFaq.question;
            faqAnswer.textContent = selectedFaq.answer;

            faqModal.classList.add("show");
            document.body.style.overflow = "hidden";
        });
    });

    function closeFaqModal() {
        faqModal.classList.remove("show");
        document.body.style.overflow = "";
    }

    faqClose.addEventListener("click", closeFaqModal);

    faqModal.addEventListener("click", event => {
        if (event.target === faqModal) {
            closeFaqModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeFaqModal();
        }
    });
}


const purchaseFlip = document.getElementById("purchaseFlip");

if (purchaseFlip) {
    purchaseFlip.addEventListener("click", function(event) {
        if (event.target.closest("a")) return;
        purchaseFlip.classList.toggle("flipped");
    });
}


/* ===== MUHLACH CONTACT FORM - EMAILJS ===== */

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    emailjs.init({
        publicKey: "tiamHE4yZ-ctqkvRG"
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector(".contact-submit");
        const messageBox = document.querySelector("#contact-message");

        submitButton.disabled = true;
        submitButton.textContent = "SENDING...";

        messageBox.textContent = "Sending your message...";

        emailjs.sendForm(
            "service_v5grmzr",
            "template_eykfg7s",
            contactForm
        )
        .then(function () {
            messageBox.textContent =
                "Thank you! Your message has been sent successfully.";

            contactForm.reset();
        })
        .catch(function (error) {
            console.error("EmailJS Error:", error);

            messageBox.textContent =
                "Sorry, your message could not be sent. Please try again.";
        })
        .finally(function () {
            submitButton.disabled = false;
            submitButton.textContent = "CONTACT US";
        });
    });
}



