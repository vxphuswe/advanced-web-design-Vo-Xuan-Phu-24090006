/* =========================================================
   SCRIPT CHO TRANG WOMEN'S PRODUCTS
   - Tạo các tab: All, Clothings, Bags, Shoes, Watches, Googles
   - Hiển thị sản phẩm theo tab đang chọn (mặc định 2 sản phẩm)
   - Nút VIEW ALL để xem hết sản phẩm
   - Nút ADD TO CART để thêm vào giỏ hàng
   ========================================================= */

// ---------- Dữ liệu danh mục ----------
var categories = [
  { id: "all",       name: "All" },
  { id: "clothings", name: "Clothings" },
  { id: "bags",      name: "Bags" },
  { id: "shoes",     name: "Shoes" },
  { id: "watches",   name: "Watches" },
  { id: "googles",   name: "Googles" }
];

// ---------- Dữ liệu sản phẩm ----------
// oldPrice = 0 nghĩa là sản phẩm không có giá cũ
var products = [
  { id: 1, name: "Women Bags",          category: "bags",      price: 100, oldPrice: 50,  image: "images/bag1.jpg" },
  { id: 2, name: "Google",              category: "googles",   price: 25,  oldPrice: 0,   image: "images/google.jpg" },
  { id: 3, name: "Quilted Chain Bag",   category: "bags",      price: 85,  oldPrice: 110, image: "images/bag2.jpg" },
  { id: 4, name: "Handmade Beaded Bag", category: "bags",      price: 40,  oldPrice: 0,   image: "images/bag3.jpg" },
  { id: 5, name: "Dress",               category: "clothings", price: 45,  oldPrice: 60,  image: "images/dress.svg" },
  { id: 6, name: "Shoes",               category: "shoes",     price: 55,  oldPrice: 0,   image: "images/shoes.svg" },
  { id: 7, name: "Watch",               category: "watches",   price: 90,  oldPrice: 120, image: "images/watch.svg" }
];

// Số sản phẩm hiển thị khi chưa bấm VIEW ALL (giống hình mẫu là 2)
var LIMIT = 2;

// ---------- Biến trạng thái ----------
var currentTab = "all";   // tab đang chọn
var showAll = false;      // đã bấm VIEW ALL hay chưa
var cartCount = 0;        // số lượng trong giỏ

// ---------- Lấy các phần tử HTML ----------
var tabsEl    = document.getElementById("tabs");
var listEl    = document.getElementById("list");
var countEl   = document.getElementById("count");
var viewAllEl = document.getElementById("viewall");
var toastEl   = document.getElementById("toast");
var cartEl    = document.querySelector(".cart");


/* ---------------------------------------------------------
   Hàm định dạng giá tiền: 100 -> "€100.00"
   --------------------------------------------------------- */
function formatPrice(number) {
  return "€" + number.toFixed(2);
}


/* ---------------------------------------------------------
   Tạo các tab (dạng link chữ xanh)
   --------------------------------------------------------- */
function renderTabs() {
  tabsEl.innerHTML = "";

  for (var i = 0; i < categories.length; i++) {
    var cat = categories[i];
    var link = document.createElement("a");

    link.href = "#";
    link.textContent = cat.name;
    link.setAttribute("data-id", cat.id);

    if (cat.id === currentTab) {
      link.classList.add("active");
    }

    // Khi bấm vào tab thì đổi danh mục
    link.addEventListener("click", function (e) {
      e.preventDefault();
      currentTab = this.getAttribute("data-id");
      showAll = false;
      renderTabs();
      renderProducts();
    });

    tabsEl.appendChild(link);
  }
}


/* ---------------------------------------------------------
   Lọc sản phẩm theo tab đang chọn
   --------------------------------------------------------- */
function getFilteredProducts() {
  if (currentTab === "all") {
    return products;
  }

  var result = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].category === currentTab) {
      result.push(products[i]);
    }
  }
  return result;
}


/* ---------------------------------------------------------
   Tạo HTML cho 1 sản phẩm
   --------------------------------------------------------- */
function createProductItem(p) {
  var item = document.createElement("div");
  item.className = "item";

  // Nếu có giá cũ thì hiện thêm 1 dòng gạch ngang
  var oldPriceHtml = "";
  if (p.oldPrice > 0) {
    oldPriceHtml = '<p class="old-price">' + formatPrice(p.oldPrice) + '</p>';
  }

  item.innerHTML =
    '<div class="thumb">' +
      '<img src="' + p.image + '" alt="' + p.name + '">' +
    '</div>' +
    '<p class="name">' + p.name + '</p>' +
    '<p class="price">' + formatPrice(p.price) + '</p>' +
    oldPriceHtml +
    '<button class="add" type="button" data-id="' + p.id + '">Add to cart</button>';

  return item;
}


/* ---------------------------------------------------------
   Hiển thị danh sách sản phẩm
   --------------------------------------------------------- */
function renderProducts() {
  var list = getFilteredProducts();
  listEl.innerHTML = "";

  // Không có sản phẩm nào
  if (list.length === 0) {
    listEl.innerHTML = '<p class="empty">Chưa có sản phẩm trong danh mục này.</p>';
    updateViewAll(0);
    return;
  }

  // Nếu chưa bấm VIEW ALL thì chỉ hiện LIMIT sản phẩm đầu
  var max = showAll ? list.length : Math.min(LIMIT, list.length);

  for (var i = 0; i < max; i++) {
    listEl.appendChild(createProductItem(list[i]));
  }

  updateViewAll(list.length);
}


/* ---------------------------------------------------------
   Cập nhật chữ của nút VIEW ALL
   --------------------------------------------------------- */
function updateViewAll(total) {
  if (showAll && total > LIMIT) {
    viewAllEl.textContent = "Show less";
  } else {
    viewAllEl.textContent = "View all";
  }
}


/* ---------------------------------------------------------
   Thêm vào giỏ hàng
   --------------------------------------------------------- */
function addToCart(productId) {
  var product = null;

  for (var i = 0; i < products.length; i++) {
    if (products[i].id === productId) {
      product = products[i];
      break;
    }
  }

  if (product === null) {
    return;
  }

  cartCount++;
  countEl.textContent = cartCount;

  // Lưu lại số lượng để reload trang không bị mất
  try {
    localStorage.setItem("cartCount", cartCount);
  } catch (e) {
    console.log("Không lưu được giỏ hàng:", e);
  }

  // Hiệu ứng nảy cho giỏ hàng
  cartEl.classList.remove("bump");
  void cartEl.offsetWidth; // để animation chạy lại
  cartEl.classList.add("bump");

  showToast("Đã thêm \"" + product.name + "\" vào giỏ");
}


/* ---------------------------------------------------------
   Hiện thông báo nhỏ trong 2 giây
   --------------------------------------------------------- */
var toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.classList.remove("show");
  }, 2000);
}


/* ---------------------------------------------------------
   Đọc số lượng giỏ hàng đã lưu
   --------------------------------------------------------- */
function loadCart() {
  try {
    var saved = localStorage.getItem("cartCount");
    if (saved !== null) {
      cartCount = parseInt(saved, 10) || 0;
    }
  } catch (e) {
    cartCount = 0;
  }
  countEl.textContent = cartCount;
}


/* ---------------------------------------------------------
   Gắn sự kiện
   --------------------------------------------------------- */

// Event delegation: chỉ gắn 1 sự kiện cho cả danh sách
listEl.addEventListener("click", function (e) {
  if (e.target.classList.contains("add")) {
    var id = parseInt(e.target.getAttribute("data-id"), 10);
    addToCart(id);
  }
});

// Bấm VIEW ALL để xem hết / thu gọn
viewAllEl.addEventListener("click", function (e) {
  e.preventDefault();
  showAll = !showAll;
  renderProducts();
});


/* ---------------------------------------------------------
   Chạy khi trang load xong
   --------------------------------------------------------- */
loadCart();
renderTabs();
renderProducts();
