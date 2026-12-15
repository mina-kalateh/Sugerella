var items = [
    { n: "Chocolate chunk cookies", d: "Crisp edges, soft centres, generous chocolate.", p: 14, l: "chocolate chunk cookie" },
    { n: "Chocolate fudge cake", d: "A rich little celebration, any day.", p: 48, l: "chocolate fudge cake" },
    { n: "Vanilla-glazed cinnamon rolls", d: "Soft swirls with a sweet vanilla finish.", p: 18, l: "cinnamon rolls" }
];
var heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
var box = document.getElementById("products"), count = 0, out = document.getElementById("count");
items.forEach(function (it, i) {
    var c = document.createElement("article"); c.className = "shop";
    c.innerHTML = '<div class="awn-wrap" aria-hidden="true"><div class="awn"></div></div><div class="card"><div class="ph" style="background:radial-gradient(circle at ' + (30 + i * 20) + '% 30%,var(--sugar),' + (i === 1 ? 'var(--cream)' : 'var(--blue)') + ')"><button type="button" class="icon heart" aria-pressed="false" aria-label="Add ' + it.n + ' to wishlist">' + heart + '</button><span>Photo: ' + it.l + '</span></div><h3>' + it.n + '</h3><p>' + it.d + '</p><div class="buy"><span class="price">$' + it.p + '</span><button type="button" class="btn add">Add to cart</button></div></div>';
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

