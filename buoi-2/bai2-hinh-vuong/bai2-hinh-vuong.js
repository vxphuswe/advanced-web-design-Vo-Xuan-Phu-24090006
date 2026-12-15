// =====================================
// JAVASCRIPT CHO BÀI 2 - VẼ 4 x 4 HÌNH VUÔNG
// =====================================

// Vòng lặp ngoài: 4 hàng
for (let i = 1; i <= 4; i++) {

    // Vòng lặp trong: mỗi hàng 4 hình vuông
    for (let j = 1; j <= 4; j++) {
        document.write('<div class="hinhvuong"></div>');
    }

    // Hết 1 hàng thì xuống dòng
    document.write('<br>');
}
