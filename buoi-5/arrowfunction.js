// ============================================================
// Demo Arrow Function (hàm mũi tên) - ES6
// Chạy bằng lệnh: node arrowfunction.js
// ============================================================

// 1. Arrow function chào hỏi
const hello = (name, message) => {
    console.log(`Xin chào ${name}, ${message}`);
};

hello("Võ Xuân Phú", "chúc bạn học tốt Node.js!");

// 2. Arrow function tính diện tích hình chữ nhật
const tinhDienTich = (chieuDai, chieuRong) => chieuDai * chieuRong;

const dai = 8;
const rong = 5;
console.log(`Diện tích HCN (${dai} x ${rong}) = ${tinhDienTich(dai, rong)}`);
