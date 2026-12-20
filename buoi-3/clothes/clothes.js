// =====================================
// JAVASCRIPT CHO BÀI CLOTHES
// =====================================

// Biến đếm số thứ tự (No), bắt đầu từ 0
var id = 0;

// Biến lưu tổng tiền của tất cả sản phẩm
var total = 0;


// Hàm chạy khi bấm nút Add (gắn bằng onclick="add()" trong HTML)
function add() {

    // 1. Lấy dữ liệu người dùng nhập trong form có id="frm"
    var pname = frm.pname.value;
    var qty   = frm.qty.value;
    var price = frm.pri.value;

    // 2. Kiểm tra: nếu còn ô nào trống thì báo lỗi và dừng lại
    if (pname == "" || qty == "" || price == "") {
        alert("Vui lòng nhập đầy đủ tên, số lượng và giá!");
        return;
    }

    // 3. Tăng số thứ tự lên 1
    id++;

    // 4. Tính thành tiền = số lượng x giá
    var sub = qty * price;

    // 5. Tạo 1 dòng mới cho bảng
    var row = "<tr>";
    row += "<td>" + id + "</td>";
    row += "<td>" + pname + "</td>";
    row += "<td>" + qty + "</td>";
    row += "<td>" + price + "</td>";
    row += "<td>" + sub + "</td>";
    row += "</tr>";

    // 6. Thêm dòng mới vào cuối phần tbody
    document.getElementById("tbody").innerHTML += row;

    // 7. Cộng thành tiền vào tổng, rồi hiện tổng mới ở ô id="total"
    total = total + sub;
    document.getElementById("total").innerHTML = total;

    // 8. Xoá các ô nhập để nhập sản phẩm tiếp theo
    frm.reset();
}
