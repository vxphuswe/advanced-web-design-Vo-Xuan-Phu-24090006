// =====================================
// JAVASCRIPT CHO BÀI 3 - Ô VUÔNG XÁM ĐỎ XEN KẼ
// =====================================

var soHang = 6;    // số hàng
var soCot = 11;    // số ô trên mỗi hàng

for (var i = 0; i < soHang; i++) {

    // Hàng chẵn (0, 2, 4) màu xám, hàng lẻ (1, 3, 5) màu đỏ
    var mau = (i % 2 == 0) ? "gray" : "red";

    for (var j = 0; j < soCot; j++) {
        document.write("<div class='square " + mau + "'></div>");
    }

    // Xoá float để hàng sau xuống dòng mới
    document.write("<div style='clear:both'></div>");
}
