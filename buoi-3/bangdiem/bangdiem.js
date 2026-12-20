"use strict";

const formBangDiem = document.getElementById("form-bang-diem");
const diemHocKy1 = document.getElementById("diem-hoc-ky-1");
const diemHocKy2 = document.getElementById("diem-hoc-ky-2");
const diemTongKet = document.getElementById("diem-tong-ket");
const xepLoai = document.getElementById("xep-loai");

formBangDiem.addEventListener("submit", function (suKien) {
    suKien.preventDefault();

    if (!formBangDiem.reportValidity()) {
        return;
    }

    const diem1 = Number(diemHocKy1.value);
    const diem2 = Number(diemHocKy2.value);
    const diemTrungBinh = (diem1 + diem2 * 2) / 3;

    diemTongKet.textContent = diemTrungBinh.toFixed(2);
    xepLoai.textContent = `Danh hiệu: Học sinh ${phanLoai(diemTrungBinh)}`;
});

formBangDiem.addEventListener("reset", function () {
    diemTongKet.textContent = "Chưa có kết quả";
    xepLoai.textContent = "";
});

function phanLoai(diem) {
    if (diem >= 8) {
        return "Giỏi";
    }
    if (diem >= 6.5) {
        return "Khá";
    }
    if (diem >= 5) {
        return "Trung bình";
    }
    if (diem >= 3.5) {
        return "Yếu";
    }
    return "Kém";
}