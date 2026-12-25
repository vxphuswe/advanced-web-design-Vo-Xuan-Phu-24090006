// ============================================================
// 1. KHAI BÁO 2 MẢNG CHỨA CÁC ĐỐI TƯỢNG (ARRAY OF OBJECTS)
//    - Mảng man: chứa 4 sản phẩm Thời Trang Nam
//    - Mảng woment: chứa 4 sản phẩm Thời Trang Nữ
//    Mỗi phần tử là 1 đối tượng { id, name, code, price, image }
// ============================================================

var man = [
    {
        id: 1,
        name: "Áo thun đen oversize phối jean xám",
        code: "MN0001",
        price: "320.000 đ",
        image: "images/man1.webp"
    },
    {
        id: 2,
        name: "Áo khoác nâu phối quần ống rộng đen",
        code: "MN0002",
        price: "480.000 đ",
        image: "images/man2.webp"
    },
    {
        id: 3,
        name: "Áo thun xám cổ nút phối quần tây đen",
        code: "MN0003",
        price: "350.000 đ",
        image: "images/man3.jpg"
    },
    {
        id: 4,
        name: "Set áo polo trắng phối quần short",
        code: "MN0004",
        price: "290.000 đ",
        image: "images/man4.jpg"
    }
];

var woment = [
    {
        id: 1,
        name: "Set áo trễ vai hoa nhí quần ống rộng be",
        code: "NU0001",
        price: "320.000 đ",
        oldPrice: "420.000 đ",
        image: "images/woman1.jpg"
    },
    {
        id: 2,
        name: "Set áo khoác kaki lửng chân váy xếp ly nâu",
        code: "NU0002",
        price: "450.000 đ",
        oldPrice: "580.000 đ",
        image: "images/woman2.webp"
    },
    {
        id: 3,
        name: "Áo khoác dạ tweed kem phối chân váy nâu",
        code: "NU0003",
        price: "490.000 đ",
        oldPrice: "620.000 đ",
        image: "images/woman3.jpg"
    },
    {
        id: 4,
        name: "Set dạ tweed trắng cổ nâu chân váy da xếp ly",
        code: "NU0004",
        price: "550.000 đ",
        oldPrice: "690.000 đ",
        image: "images/woman4.jpg"
    }
];

// ============================================================
// 2. HÀM HIỂN THỊ DANH SÁCH SẢN PHẨM RA MÀN HÌNH
//    Dùng vòng lặp for để duyệt qua từng phần tử trong mảng
//    và ghép chuỗi HTML đổ vào thẻ có id="men" và id="woment"
// ============================================================

function listProducts(keyword) {
    // Lấy 2 khung chứa sản phẩm trong HTML bằng id
    var menBox = document.getElementById("men");
    var womentBox = document.getElementById("woment");

    // Xóa nội dung cũ trước khi vẽ lại (tránh bị nhân đôi khi tìm kiếm)
    menBox.innerHTML = "";
    womentBox.innerHTML = "";

    // Chuyển từ khóa tìm kiếm về chữ thường để so sánh không phân biệt hoa/thường
    var key = "";
    if (keyword) {
        key = keyword.toLowerCase().trim();
    }

    // --- Vòng lặp 1: Hiển thị Thời Trang Nam ---
    var menCount = 0;
    for (var i = 0; i <= man.length - 1; i++) {
        // Nếu có từ khóa mà tên sản phẩm không chứa từ khóa thì bỏ qua
        if (key !== "" && man[i].name.toLowerCase().indexOf(key) === -1) {
            continue;
        }

        var demo = '<div class="card">';
        demo += '<img src="' + man[i].image + '" alt="' + man[i].name + '" class="card-img-top">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + man[i].name + '</h5>';
        demo += '<p class="card-code">Mã SP: ' + man[i].code + '</p>';
        demo += '<p class="card-price">' + man[i].price + '</p>';
        demo += '<button type="button" class="btn btn-men" onclick="oder(\'' + man[i].name + '\')">Đặt mua</button>';
        demo += '</div>';
        demo += '</div>';

        // Nối thêm card vừa tạo vào bên trong id="men"
        menBox.innerHTML += demo;
        menCount++;
    }

    if (menCount === 0) {
        menBox.innerHTML = '<p class="empty-msg">Không tìm thấy sản phẩm nam phù hợp.</p>';
    }

    // --- Vòng lặp 2: Hiển thị Thời Trang Nữ ---
    var womenCount = 0;
    for (var i = 0; i <= woment.length - 1; i++) {
        if (key !== "" && woment[i].name.toLowerCase().indexOf(key) === -1) {
            continue;
        }

        var demo = '<div class="card">';
        demo += '<img src="' + woment[i].image + '" alt="' + woment[i].name + '" class="card-img-top">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + woment[i].name + '</h5>';
        demo += '<p class="card-code">Mã SP: ' + woment[i].code + '</p>';
        demo += '<p class="card-price">' + woment[i].price;
        // Nếu có giá cũ thì hiện thêm thẻ span bị gạch ngang
        if (woment[i].oldPrice) {
            demo += '<span class="old-price">' + woment[i].oldPrice + '</span>';
        }
        demo += '</p>';
        demo += '<button type="button" class="btn btn-women" onclick="oder(\'' + woment[i].name + '\')">Đặt Mua</button>';
        demo += '</div>';
        demo += '</div>';

        // Nối thêm card vừa tạo vào bên trong id="woment"
        womentBox.innerHTML += demo;
        womenCount++;
    }

    if (womenCount === 0) {
        womentBox.innerHTML = '<p class="empty-msg">Không tìm thấy sản phẩm nữ phù hợp.</p>';
    }
}

// ============================================================
// 3. HÀM XỬ LÝ KHI BẤM NÚT "ĐẶT MUA"
// ============================================================

function oder(productName) {
    alert("Thank you for your order!\nSản phẩm: " + productName);
}

// ============================================================
// 4. HÀM XỬ LÝ KHI BẤM NÚT "TÌM KIẾM"
// ============================================================

function searchProducts() {
    var input = document.getElementById("keyword");
    listProducts(input.value);
}

// Gọi hàm để hiển thị toàn bộ sản phẩm ngay khi mở trang
listProducts("");
