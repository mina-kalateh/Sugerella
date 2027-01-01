var inPages = location.pathname.indexOf("/pages/") > -1;
var root = inPages ? "../" : "", pages = inPages ? "" : "pages/";
var items = [
  { id: "cookies", c: "cookie", n: "Chocolate chunk cookies", d: "Crisp edges, soft centres, generous chocolate.", p: 14, img: "chocolate-chunk-cookie.webp" },
  { id: "fudge-cake", c: "cake", n: "Vanilla fudge cake", d: "A rich little celebration, any day.", p: 48, img: "vanilla-fudge-cake.webp" },
  { id: "rolls", c: "roll", n: "Cinnamon rolls", d: "Soft swirls with a sweet vanilla finish.", p: 18, img: "cinnamon-rolls.webp" },
  { id: "blueberry-vanilla-scones", c: "cookies", n: "Blueberry Vanilla Scones", d: "Buttery, crumbly with bursts of juicy blueberries", p: 25, img: "blueberry-vanilla-scones.webp" },
  { id: "butter-cookies", c: "cookies", n: "Butter Cookies", d: "Crips, buttery bites ith a delicate sweetness", p: 30, img: "butter-cookies.webp" },
  { id: "butter-croissants", c: "roll", n: "Butter Croissants", d: "Golden, flaky layers, baked to buttery perfection", p: 50, img: "butter-croissants.webp" },
  { id: "pastel-macarons", c: "roll", n: "Pastel Macarons", d: "Delicate shells, soft fillings, and a little sweetness", p: 12, img: "pastel-macarons.webp" },
  { id: "mini-fruit-tarts", c: "cake", n: "Mini Fruit Tarts", d: "Buttery pastry filled with vanilla cream and fresh fruit", p: 120, img: "mini-fruit-tarts.webp" },
  { id: "french-madeleines", c: "cake", n: "French Madeleines", d: "Soft buttery sponge with a golden shell", p: 45, img: "french-madeleines.webp" },
  { id: "fruit-danish-pastries", c: "roll", n: "Fruit Danish Pastries", d: "Flaky golden pastry with cream vanilla and fresh fruit", p: 26, img: "fruit-danish-pastries.webp" },
  { id: "walnut-brownie-bites", c: "cake", n: "Walnut Brownie Bites", d: "Fudgy and rich", p: 87, img: "walnut-brownie-bites.webp" },
  { id: "vanilla-cupcakes", c: "cake", n: "Vanilla Cupcakes", d: "Fluffy vanilla sponge topped with silky buttercream", p: 20, img: "vanilla-cupcakes.webp" }
];

var extra = {
  "cookies": {
    video: "assets/videos/cookies.mp4", photos: ["assets/images/cookies-step1.webp", "assets/images/cookies-step2.webp", "assets/images/cookies-step3.webp"], weight: "6 cookies, about 360 g", ingredients: ["Wheat flour", "Butter", "Brown sugar", "White sugar", "Eggs", "Dark chocolate chunks", "Vanilla extract", "Baking soda", "Salt"], steps: [
      "Cream the softened butter with both sugars until light and fluffy.",
      "Add the eggs and vanilla, then mix well.",
      "Fold in the flour, baking soda and salt until just combined.",
      "Stir in the chocolate chunks and chill the dough for 30 minutes.",
      "Scoop onto a lined tray and bake at 180°C for 10–12 minutes.",
      "Cool on the tray for 10 minutes before serving."
    ], about: "Our chocolate chunk cookies are baked in small batches, with crisp golden edges and soft, chewy centres. Generous chunks of chocolate melt into every bite. They are perfect with a cup of coffee, a glass of milk, or as a little gift for someone sweet."
  },
  "fudge-cake": {
    video: "assets/videos/vanilla-fudge-cake.mp4", photos: ["assets/images/fudge-cake-1.webp", "assets/images/fudge-cake-2.webp", "assets/images/fudge-cake-3.webp"], weight: "About 1 kg, serves 8-10", ingredients: ["Wheat flour", "Suger", "Butter", "Eggs", "Whole milk", "Vanilla extract", "Baking powder", "Salt", "Vanilla fudage frosting (butter, brown suger, cream, icing suger, vanilla"], steps: ["Preheat the oven to 175°C and line a round cake tin.",
      "Cream the butter and sugar until pale and fluffy.",
      "Add the eggs one at a time, then the vanilla.",
      "Fold in the flour, baking powder and salt, alternating with the milk.",
      "Bake for 40–45 minutes, until a skewer comes out clean.",
      "Cool completely on a wire rack.",
      "Simmer the butter, brown sugar and cream, then whisk in icing sugar and vanilla.",
      "Spread the fudge frosting over the cake and let it set."], about: "Our vanilla fudge cake is a soft, buttery sponge filled with real vanilla warmth and topped with smooth, creamy fudge frosting. Baked to order in small batches, it makes any day feel like a little celebration. Contains wheat, milk and eggs."
  },
  "rolls": {
    video: "assets/videos/cinnamon-rolls.mp4", photos: ["assets/images/rolls-1.webp", "assets/images/rolls-2.webp", "assets/images/rolls-3.webp"], weight: "6 rolls, about 600 g", ingredients: ["Wheat flour", "Whole milk", "Butter", "Sugar", "Eggs", "Yeast", "Salt", "Brown sugar", "Cinnamon", "Vanilla icing (icing sugar, butter, milk, vanilla)"], steps: ["Warm the milk, stir in the yeast with a little sugar and let it foam.",
      "Mix in the flour, eggs, butter and salt, then knead until smooth.",
      "Let the dough rise until doubled, about 1 hour.",
      "Roll it out and spread with butter, brown sugar and cinnamon.",
      "Roll into a log and cut into 6 swirls.",
      "Let the rolls rise for 30 minutes.",
      "Bake at 180°C for 22–25 minutes, until golden.",
      "Drizzle with vanilla icing while still warm."], about: "Our cinnamon rolls are soft, fluffy swirls filled with buttery brown sugar and warm cinnamon, finished with a sweet vanilla icing. Best enjoyed slightly warm. Contains wheat, milk and eggs."
  },
  "blueberry-vanilla-scones": {
    video: "assets/videos/blueberry-vanilla-scones.mp4", photos: ["assets/images/blueberry-vanilla-scones-1.webp", "assets/images/blueberry-vanilla-scones-2.webp", "assets/images/blueberry-vanilla-scones-3.webp"], weight: "6 scones, about 480 g", ingredients: ["Wheat flour", "Cold butter", "Sugar", "Baking powder", "Salt", "Eggs", "Cream", "Vanilla extract", "Blueberries"], steps: ["Preheat the oven to 200°C and line a baking tray.",
      "Whisk the flour, sugar, baking powder and salt.",
      "Rub in the cold butter until the mixture looks like coarse crumbs.",
      "Add the egg, cream and vanilla, then gently fold in the blueberries.",
      "Pat into a round and cut into 6 wedges.",
      "Bake for 18–22 minutes, until golden."], about: "Our blueberry vanilla scones are buttery and tender, with golden tops and juicy blueberries in every bite. Lovely with tea, cream or a little jam. Contains wheat, milk and eggs."
  },
  "butter-cookies": {
    video: "assets/videos/butter-cookies.mp4", photos: ["assets/images/butter-cookies-1.webp","assets/images/butter-cookies-2.webp","assets/images/butter-cookies-3.webp"],
    weight: "About 250 g",
    ingredients: ["Wheat flour", "Butter", "Icing sugar", "Eggs", "Vanilla extract", "Salt"],
    steps: [
      "Beat the softened butter and icing sugar until creamy.",
      "Add the egg and vanilla.",
      "Fold in the flour and salt.",
      "Pipe swirls onto a lined tray and chill for 20 minutes.",
      "Bake at 175°C for 12–15 minutes, until lightly golden."
    ],
    about: "Our butter cookies are crisp, delicate swirls with a rich buttery flavour that melts in your mouth. Perfect with tea or as a small gift. Contains wheat, milk and eggs."
  },
  "butter-croissants": {
    video: "assets/videos/butter-croissants.mp4", photos: ["assets/images/butter-croissants-1.webp","assets/images/butter-croissants-2.webp","assets/images/butter-croissants-3.webp"],
    weight: "4 croissants, about 300 g",
    ingredients: ["Wheat flour", "Butter", "Whole milk", "Sugar", "Yeast", "Salt", "Egg (for glaze)"],
    steps: [
      "Mix the flour, milk, sugar, yeast and salt into a smooth dough, then chill.",
      "Roll out the dough and wrap it around a flat block of cold butter.",
      "Roll and fold three times, chilling between folds.",
      "Roll thin, cut into triangles and shape the croissants.",
      "Let them rise until puffy, about 2 hours.",
      "Brush with egg and bake at 200°C for 18–20 minutes."
    ],
    about: "Our butter croissants are made slowly, layer by layer, for a crisp golden shell and a soft, airy centre. Best enjoyed fresh with coffee. Contains wheat, milk and eggs."
  },
  "pastel-macarons": {
    video: "assets/videos/pastel-macarons.mp4", photos: [], weight: "12 macarons, about 240 g",
    ingredients: ["Almond flour", "Icing sugar", "Egg whites", "Sugar", "Butter", "Vanilla", "Food colouring"],
    steps: ["Sift the almond flour and icing sugar.", "Whisk the egg whites and sugar to stiff peaks.", "Fold together and pipe small rounds.", "Rest 30 minutes, then bake at 150°C for 15 minutes.", "Cool and sandwich with buttercream."],
    about: "Delicate pastel shells with a soft, creamy centre. Contains almonds, milk and eggs."
  },
  "mini-fruit-tarts": {
    video: "assets/videos/mini-fruit-tarts.mp4", photos: [], weight: "6 tarts, about 420 g",
    ingredients: ["Wheat flour", "Butter", "Sugar", "Eggs", "Milk", "Cornflour", "Vanilla", "Fresh fruit"],
    steps: ["Make the sweet pastry and chill it.", "Line the tart tins and bake at 180°C for 15 minutes.", "Cook the vanilla pastry cream and cool it.", "Fill the shells.", "Top with fresh fruit."],
    about: "Little crisp tarts filled with vanilla cream and fresh fruit. Contains wheat, milk and eggs."
  },
  "french-madeleines": {
    video: "assets/videos/french-madeleines.mp4", photos: [], weight: "12 madeleines, about 300 g",
    ingredients: ["Wheat flour", "Butter", "Sugar", "Eggs", "Baking powder", "Lemon zest", "Salt"],
    steps: ["Whisk the eggs and sugar.", "Fold in the flour, baking powder and salt.", "Add melted butter and lemon zest.", "Chill for 1 hour.", "Bake at 190°C for 10–12 minutes."],
    about: "Soft, golden French cakes with a gentle lemon scent. Contains wheat, milk and eggs."
  }, "fruit-danish-pastries": {
    video: "", photos: [], weight: "6 pastries, about 500 g",
    ingredients: ["Wheat flour", "Butter", "Milk", "Sugar", "Yeast", "Eggs", "Salt", "Custard", "Fresh fruit"],
    steps: ["Prepare the laminated dough and chill.", "Cut squares and fold the corners.", "Proof until puffy.", "Fill with custard and fruit.", "Bake at 190°C for 18–20 minutes."],
    about: "Buttery, flaky pastries with smooth custard and fruit. Contains wheat, milk and eggs."
  }, "walnut-brownie-bites": {
    video: "", photos: ["assets/images/walnut-brownie-bites-1.webp","assets/images/walnut-brownie-bites-2.webp","assets/images/walnut-brownie-bites-3.webp"], weight: "12 bites, about 360 g",
    ingredients: ["Dark chocolate", "Butter", "Sugar", "Eggs", "Wheat flour", "Cocoa", "Walnuts", "Salt"],
    steps: ["Melt the chocolate and butter.", "Whisk in the sugar and eggs.", "Fold in the flour, cocoa, salt and walnuts.", "Bake at 175°C for 22–25 minutes.", "Cool and cut into bites."],
    about: "Rich, fudgy brownie bites with toasted walnuts. Contains walnuts, wheat, milk and eggs. May contain soy."
  }, "vanilla-cupcakes": {
    video: "", photos: ["assets/images/vanilla-cupcakes-1.webp","assets/images/vanilla-cupcakes-2.webp","assets/images/vanilla-cupcakes-3.webp"], weight: "6 cupcakes, about 420 g",
    ingredients: ["Wheat flour", "Sugar", "Butter", "Eggs", "Milk", "Baking powder", "Vanilla", "Icing sugar"],
    steps: ["Cream the butter and sugar.", "Add the eggs and vanilla.", "Fold in the flour, baking powder and milk.", "Bake at 175°C for 20 minutes.", "Cool and pipe the buttercream."],
    about: "Light, fluffy cupcakes with swirls of vanilla buttercream. Contains wheat, milk and eggs."
  },
};
function $(s) { return document.querySelector(s); }
function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
var cart = load("sg-cart", {}), wish = load("sg-wish", []);
function find(id) { return items.filter(function (i) { return i.id === id; })[0]; }
function count() { $("#count").textContent = items.reduce(function (t, i) { return t + (cart[i.id] || 0); }, 0); }
var heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
function photo(i) { return '<img src="' + root + 'assets/images/' + i.img + '" alt="' + i.n + '">'; }
function card(i) {
  var link = pages + "product.html?id=" + i.id;
  return '<article class="shop" data-id="' + i.id + '" data-cat="' + i.c + '"><div class="awn-wrap" aria-hidden="true"><div class="awn"></div></div><div class="card"><div class="ph"><a href="' + link + '">' + photo(i) + '</a><button type="button" class="icon heart" data-wish="' + i.id + '" aria-pressed="' + (wish.indexOf(i.id) > -1) + '" aria-label="Wishlist ' + i.n + '">' + heart + '</button></div><h3><a href="' + link + '">' + i.n + '</a></h3><p>' + i.d + '</p><div class="buy"><span class="price">$' + i.p + '</span><button type="button" class="btn" data-add="' + i.id + '">Add to cart</button></div></div></article>';
}
var box = $("#products");
function grid() {
  if (!box) return;
  var page = box.dataset.page;
  var list = items;
  if (page === "wishlist") list = items.filter(function (i) { return wish.indexOf(i.id) > -1; });
  if (!page) list = items.slice(0, 4);
  box.innerHTML = list.map(card).join("") || '<p>Nothing saved yet. <a class="link" href="shop.html">Browse bakes</a></p>';
}
var drawer = document.createElement("dialog");
drawer.className = "drawer"; drawer.setAttribute("aria-label", "Your cart");
drawer.innerHTML = '<div class="awn-wrap" aria-hidden="true"><div class="awn"></div></div><div class="drawer-head"><h2>Your cart</h2><button type="button" class="icon" data-close aria-label="Close">✕</button></div><div id="cart-list"></div>';
document.body.appendChild(drawer);
drawer.addEventListener("click", function (e) { if (e.target === drawer || e.target.closest("[data-close]")) drawer.close(); });
var trash = '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
function cartView() {
  var total = 0;
  var rows = items.filter(function (i) { return cart[i.id]; }).map(function (i) {
    total += i.p * cart[i.id];
    return '<div class="row">' + photo(i) + '<div><h3>' + i.n + '</h3>$' + i.p + '</div><div class="qty"><button type="button" class="icon" data-step="-1" data-id="' + i.id + '" aria-label="Less">−</button>' + cart[i.id] + '<button type="button" class="icon" data-step="1" data-id="' + i.id + '" aria-label="More">+</button><button type="button" class="icon" data-remove="' + i.id + '" aria-label="Remove">' + trash + '</button></div></div>';
  }).join("");
  $("#cart-list").innerHTML = rows ? rows + '<p class="total">Total: $' + total + '</p><a class="btn" href="' + pages + 'checkout.html">Checkout</a>' : '<div class="empty"><img src="' + root + 'assets/images/empty-box.png" alt=""><p>Your cart is empty.</p><a class="btn" href="' + pages + 'shop.html">Browse bakes</a></div>';
}
var summary = $("#summary");
function summaryView() {
  var total = 0;
  var rows = items.filter(function (i) { return cart[i.id]; }).map(function (i) {
    total += i.p * cart[i.id];
    return "<p>" + i.n + " × " + cart[i.id] + " — $" + i.p * cart[i.id] + "</p>";
  }).join("");
  summary.innerHTML = rows ? rows + '<p class="total">Total: $' + total + "</p>" : '<p>Your cart is empty. <a class="link" href="shop.html">Browse bakes</a></p>';
  summary.nextElementSibling.hidden = !rows;
}
if (summary) summaryView();
var detail = $("#detail");
if (detail) {
  var it = find(new URLSearchParams(location.search).get("id"));
  if (!it) detail.innerHTML = '<p>Product not found. <a class="link" href="shop.html">Back to shop</a></p>';
  else {
    var x = extra[it.id];
    var soon = function (t) { return '<div class="slot">' + t + ' coming soon</div>'; };
    var list = function (tag, a, t) { return a.length ? "<" + tag + ">" + a.map(function (v) { return "<li>" + v + "</li>"; }).join("") + "</" + tag + ">" : soon(t); };
    detail.innerHTML = '<div class="detail"><div class="ph">' + photo(it) + '</div><div><h1>' + it.n + '</h1><p>' + it.d + '</p><p>Weight: ' + (x.weight || "to be added") + '</p><p class="total">$' + it.p + '</p><button type="button" class="btn" data-add="' + it.id + '">Add to cart</button></div></div>' +
      '<div class="info"><h2>About this bake</h2>' + (x.about ? "<p>" + x.about + "</p>" : soon("Description")) +
      '<h2>Watch it being made</h2>' + (x.video ? '<video controls playsinline preload="metadata" src="' + root + x.video + '"></video>' : soon("Video")) +
      '<h2>Step by step</h2><div class="steps">' + (x.photos.length ? x.photos.map(function (p, n) { return '<img src="' + root + p + '" alt="Step ' + (n + 1) + '">'; }).join("") : soon("Step 1 photo") + soon("Step 2 photo") + soon("Step 3 photo")) + '</div>' +
      '<h2>Ingredients</h2>' + list("ul", x.ingredients, "Ingredients") + '<h2>Method</h2>' + list("ol", x.steps, "Recipe") + '</div>';
  }
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("button"); if (!b) return;
  var d = b.dataset;
  if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; b.textContent = "Added"; setTimeout(function () { b.textContent = "Add to cart"; }, 1200); }
  if (d.step) cart[d.id] = Math.max(0, (cart[d.id] || 0) + Number(d.step));
  if (d.remove) delete cart[d.remove];
  if (d.wish) { var at = wish.indexOf(d.wish); if (at > -1) wish.splice(at, 1); else wish.push(d.wish); save("sg-wish", wish); b.setAttribute("aria-pressed", at < 0); if (box && box.dataset.page === "wishlist") grid(); }
  if (d.add || d.step || d.remove) { save("sg-cart", cart); count(); cartView(); }
});
$("#cart").addEventListener("click", function () { drawer.showModal(); });
$('[aria-label="Wishlist"]').addEventListener("click", function () { location.href = pages + "wishlist.html"; });
var search = $('[aria-label="Search"]');
search.classList.remove("hide-sm");
search.addEventListener("click", function () { if ($("#q")) $("#q").focus(); else location.href = pages + "shop.html#q"; });

var filters = document.querySelectorAll(".filters [data-cat]");
var cat = new URLSearchParams(location.search).get("cat") || "all";
function apply() {
  var q = $("#q").value.trim().toLowerCase(), shown = 0;
  box.querySelectorAll(".shop").forEach(function (c) {
    var i = find(c.dataset.id);
    c.hidden = (cat !== "all" && i.c !== cat) || (i.n + " " + i.d).toLowerCase().indexOf(q) < 0;
    if (!c.hidden) shown++;
  });
  $("#none").hidden = shown > 0;
  filters.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.cat === cat); });
}
grid(); cartView(); count();
if ($("#q")) {
  filters.forEach(function (b) { b.addEventListener("click", function () { cat = b.dataset.cat; apply(); }); });
  $("#q").addEventListener("input", apply); apply();
}
document.querySelectorAll("form[data-done]").forEach(function (f) {
  f.addEventListener("submit", function (e) {
    e.preventDefault(); f.nextElementSibling.textContent = f.dataset.done; f.reset();
    if (location.pathname.indexOf("checkout") > -1) { cart = {}; save("sg-cart", cart); count(); summaryView(); }
  });
});

var burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", function () { burger.setAttribute("aria-expanded", menu.classList.toggle("open")); });
var login = $("#login");
function view(n) { $("#view-login").hidden = n !== "login"; $("#view-register").hidden = n !== "register"; }
$("#account").addEventListener("click", function () { view("login"); login.showModal(); });
login.addEventListener("click", function (e) {
  if (e.target === login || e.target.closest(".modal-x")) login.close();
  var t = e.target.closest("[data-view]"); if (t) view(t.dataset.view);
});
["#login-form", "#register-form"].forEach(function (s) {
  $(s).addEventListener("submit", function (e) {
    e.preventDefault(); this.reset();
    var msg = this.querySelector("[role=status]") || this.appendChild(document.createElement("p"));
    msg.setAttribute("role", "status");
    msg.textContent = "This is a demo: no account was created or signed in.";
  });
});
