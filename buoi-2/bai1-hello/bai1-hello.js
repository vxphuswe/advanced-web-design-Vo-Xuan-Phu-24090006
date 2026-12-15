// =====================================
// JAVASCRIPT CHO BÀI 1 - MY FIRST JAVASCRIPT CODE
// =====================================

// Khai báo 2 biến chuỗi
var a = "Hello";
var b = "World!";

// Nối 2 chuỗi lại, ở giữa có 1 dấu cách
var c = a + " " + b;

// Cách 1: hiện hộp thông báo
// alert(c);

// Cách 2: ghi thẳng ra trang
// document.write(c);

// Cách 3: ghi vào thẻ p có id="kq"
document.getElementById('kq').innerHTML = c;
