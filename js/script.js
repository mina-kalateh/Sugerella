var items = [
    { n: "Chocolate chunk cookies", d: "Crisp edges, soft centres, generous chocolate.", p: 14, l: "chocolate chunk cookie on a plate", img: "../assets/images/chocolate chunk cookie.webp" },
    { n: "vanilla fudge cake", d: "A rich little celebration, any day.", p: 48, l: "vanilla fudge cake", img: "../assets/images/vanilla fudge cake.webp" },
    { n: "cinnamon rolls", d: "Soft swirls with a sweet vanilla finish.", p: 18, l: "cinnamon rolls", img: "../assets/images/cinnamon rolls.webp" }
];
var heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
var box = document.getElementById("products"), count = 0, out = document.getElementById("count");
items.forEach(function (it, i) {
    var c = document.createElement("article"); c.className = "shop";
    c.innerHTML = '<div class="awn-wrap" aria-hidden="true"><div class="awn"></div></div><div class="card"><div class="ph"><img src="' + it.img + '" alt="' + it.l + '" loading="lazy"><button type="button" class="icon heart" aria-pressed="false" aria-label="Add ' + it.n + ' to wishlist">' + heart + '</button></div><h3>' + it.n + '</h3><p>' + it.d + '</p><div class="buy"><span class="price">$' + it.p + '</span><button type="button" class="btn add">Add to cart</button></div></div>';
    box.appendChild(c);
});
box.addEventListener("click", function (e) {
    var h = e.target.closest(".heart");
    if (h) { h.setAttribute("aria-pressed", h.getAttribute("aria-pressed") === "true" ? "false" : "true"); return; }
    var b = e.target.closest(".add");
    if (b) { count++; out.textContent = count; b.textContent = "Added"; setTimeout(function () { b.textContent = "Add to cart"; }, 1200); }
});
var burger = document.getElementById("burger"), menu = document.getElementById("menu");
burger.addEventListener("click", function () { var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
menu.addEventListener("click", function () { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });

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
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { login.closest(); }

    });
    document.getElementById("login-form").addEventListener("submit", function (e) { e.preventDefault(); login.closest(); });
    document.getElementById("register-form").addEventListener("submit", function (e) { e.preventDefault(); this.reset(); login.closest(); });
}
