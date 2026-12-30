// Tính diện tích hình chữ nhật bằng Arrow Function
const tinhDienTich = (dai, rong) => dai * rong;

const tinh = () => {
    const kqEl = document.getElementById("kq");
    const daiVal = document.getElementById("chieudai").value;
    const rongVal = document.getElementById("chieurong").value;

    // Kiểm tra người dùng đã nhập đủ 2 ô chưa
    if (daiVal === "" || rongVal === "") {
        kqEl.className = "result error";
        kqEl.innerText = "Vui lòng nhập đủ chiều dài và chiều rộng!";
        return;
    }

    const dai = Number(daiVal);
    const rong = Number(rongVal);

    if (dai <= 0 || rong <= 0) {
        kqEl.className = "result error";
        kqEl.innerText = "Chiều dài và chiều rộng phải lớn hơn 0!";
        return;
    }

    kqEl.className = "result";
    kqEl.innerText = `Diện tích hình chữ nhật: ${tinhDienTich(dai, rong)}`;
};
