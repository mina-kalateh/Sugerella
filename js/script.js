var items = [
    { id: "choc-cookie", n: "Chocolate chunk cookies", d: "Crisp edges, soft centres, generous chocolate.", p: 14, l: "chocolate chunk cookie on a plate", img: "../assets/images/chocolate chunk cookie.webp" },
    { id: "vanilla-cake", n: "vanilla fudge cake", d: "A rich little celebration, any day.", p: 48, l: "vanilla fudge cake", img: "../assets/images/vanilla fudge cake.webp" },
    { id: "cinnamon-rolls", n: "cinnamon rolls", d: "Soft swirls with a sweet vanilla finish.", p: 18, l: "cinnamon rolls", img: "../assets/images/cinnamon rolls.webp" }
];
var heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
var wishlist = [];
try { wishlist = JSON.parse(localStorage.getItem("wishlist")) || []; } catch (err) { wishlist = []; }
function saveWishlist() {
    try { localStorage.setItem("wishlist", JSON.stringify(wishlist)); } catch (err) { }
}

var box = document.getElementById("products"), out = document.getElementById("count");

var cartList = document.getElementById("cartList");

if (cartList) {
    var cartEmpty = document.getElementById("cartEmpty");
    var cartFooter = document.getElementById("cartFooter");
    var cartTotal = document.getElementById("cartTotal");
    var cart = {};
    try { cart = JSON.parse(localStorage.getItem("cart")) || {}; } catch (err) { cart = {}; }

    var trash = '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';

    function findItem(id) {
        return items.find(function (it) { return it.id === id; });
    }

    function addToCart(id) {
        cart[id] = Math.min((cart[id] || 0) + 1, 99);
        renderCart();
    }

    function renderCart() {
        var html = "", total = 0, qty = 0;
        Object.keys(cart).forEach(function (id) {
            var it = findItem(id);
            if (!it) { delete cart[id]; return; }
            var n = cart[id];
            total += it.p * n;
            qty += n;
            html += '<li class="cart-item" data-id="' + id + '">' +
                '<img class="cart-item-img" src="' + it.img + '" alt="" width="72" height="72">' +
                '<div>' +
                '<p class="cart-item-name">' + it.n + '</p>' +
                '<p class="cart-item-price">$' + it.p + '</p>' +
                '<div class="qty" role="group" aria-label="Quantity: ' + it.n + '">' +
                '<button type="button" class="qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>' +
                '<span class="qty-num">' + n + '</span>' +
                '<button type="button" class="qty-btn" data-action="inc" aria-label="Increase quantity">+</button>' +
                '</div>' +
                '</div>' +
                '<div class="cart-item-side">' +
                '<button type="button" class="icon cart-remove" data-action="remove" aria-label="Remove ' + it.n + ' from cart">' + trash + '</button>' +
                '<span class="cart-item-sum">$' + (it.p * n) + '</span>' +
                '</div></li>';
        });
        cartList.innerHTML = html;
        cartEmpty.classList.toggle("d-none", qty > 0);
        cartFooter.classList.toggle("d-none", qty === 0);
        cartTotal.textContent = "$" + total;
        out.textContent = qty;
        try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (err) { }
    }

    cartList.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-action]");
        if (!btn) return;
        var id = btn.closest(".cart-item").dataset.id;
        var action = btn.dataset.action;
        if (action === "inc" && cart[id] < 99) cart[id]++;
        if (action === "dec") cart[id]--;
        if (action === "remove" || cart[id] <= 0) delete cart[id];
        renderCart();
    });

    renderCart();
}

if (box) {
    items.forEach(function (it, i) {
        var c = document.createElement("article"); c.className = "shop";
        c.innerHTML = '<div class="awn-wrap" aria-hidden="true"><div class="awn"></div></div><div class="product-card"><div class="ph"><img src="' + it.img + '" alt="' + it.l + '" loading="lazy"><button type="button" class="icon heart" data-id="' + it.id + '" aria-pressed="' + wishlist.includes(it.id) + '" aria-label="wishlist ' + it.n + '">' + heart + '</button></div><h3>' + it.n + '</h3><p>' + it.d + '</p><div class="buy"><span class="price">$' + it.p + '</span><button type="button" class="btn add" data-id="' + it.id + '">Add to cart</button></div></div>';
        box.appendChild(c);
    });
    box.addEventListener("click", function (e) {
        var h = e.target.closest(".heart");
        if (h) {
            var id = h.dataset.id;
            var pos = wishlist.indexOf(id);
            if (pos === -1) { wishlist.push(id); } else { wishlist.splice(pos, 1); }
            h.setAttribute("aria-pressed", pos === -1);
            saveWishlist();
            return;
        }

        var b = e.target.closest(".add");
        if (b) {
            addToCart(b.dataset.id);
            b.textContent = "Added";
            setTimeout(function () { b.textContent = "Add to cart"; }, 1200);
        }
    });

}

var searchInput = document.getElementById("searchInput");

if (searchInput) {
    var root = document.body.dataset.root || "";
    var searchDrawer = document.getElementById("searchDrawer");
    var searchResults = document.getElementById("searchResults");
    var searchStatus = document.getElementById("searchStatus");

    var sitePages = [
        { t: "Home", u: "index.html", d: "Homemade bakery with fresh cookies, cakes and cinnamon rolls" },
        { t: "Our Story", u: "pages/our-story.html", d: "Made by hand, made with heart. The story behind Sugerella and our kitchen" }
    ];

    function matches(text, q) { return text.toLowerCase().includes(q); }

    function renderSearch() {
        var q = searchInput.value.trim().toLowerCase();
        var foundItems = [], foundPages = [], html = "";

        if (q) {
            foundItems = items.filter(function (it) { return matches(it.n + " " + it.d, q); });
            foundPages = sitePages.filter(function (p) { return matches(p.t + " " + p.d, q); });
        }

        if (foundItems.length) {
            html += '<li class="search-group">Bakes</li>' + foundItems.map(function (it) {
                return '<li class="search-item">' +
                    '<img class="search-item-img" src="' + it.img + '" alt="" width="56" height="56">' +
                    '<div><a class="search-item-name" href="' + root + 'index.html#bakes">' + it.n + '</a>' +
                    '<p class="search-item-price">$' + it.p + '</p></div>' +
                    '<button type="button" class="btn search-add" data-id="' + it.id + '">Add</button></li>';
            }).join("");
        }

        if (foundPages.length) {
            html += '<li class="search-group">Pages</li>' + foundPages.map(function (p) {
                return '<li><a class="search-page" href="' + root + p.u + '">' +
                    '<span class="search-item-name">' + p.t + '</span>' +
                    '<span class="search-item-price">' + p.d + '</span></a></li>';
            }).join("");
        }

        var total = foundItems.length + foundPages.length;
        searchStatus.textContent = !q ? "" : total ? total + (total === 1 ? " result" : " results") : "Nothing found. Try another word.";
        searchResults.innerHTML = html;
    }

    searchInput.addEventListener("input", renderSearch);

    searchResults.addEventListener("click", function (e) {
        var b = e.target.closest(".search-add");
        if (b && typeof addToCart === "function") {
            addToCart(b.dataset.id);
            b.textContent = "Added";
            setTimeout(function () { b.textContent = "Add"; }, 1200);
            return;
        }
        if (e.target.closest("a")) {
            bootstrap.Offcanvas.getOrCreateInstance(searchDrawer).hide();
        }
    });

    searchDrawer.addEventListener("shown.bs.offcanvas", function () { searchInput.focus(); });
    searchDrawer.addEventListener("hidden.bs.offcanvas", function () { searchInput.value = ""; renderSearch(); });
}

var burger = document.getElementById("burger"), menu = document.getElementById("menu");
if (burger && menu) {
    burger.addEventListener("click", function () { var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
    menu.addEventListener("click", function () { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });
}

var login = document.getElementById("login");
if (login) {
    var views = { login: document.getElementById("view-login"), register: document.getElementById("view-register") };
    function showView(name) {
        views.login.hidden = name !== "login";
        views.register.hidden = name !== "register";
        views[name].querySelector("input").focus();
    }
    document.getElementById("account").addEventListener("click", function () {
        showView("login");
        login.showModal();
    });
    login.addEventListener("click", function (e) {
        if (e.target.closest(".modal-x")) { login.close(); return; }
        var t = e.target.closest("[data-view]");
        if (t) { showView(t.dataset.view); return; }
        var r = login.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { login.close(); }

    });
    document.getElementById("login-form").addEventListener("submit", function (e) { e.preventDefault(); login.close(); });
    document.getElementById("register-form").addEventListener("submit", function (e) { e.preventDefault(); this.reset(); login.close(); });
}
