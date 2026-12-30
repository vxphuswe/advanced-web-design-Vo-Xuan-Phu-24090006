// ============================================================
// BÀI 1: Destructuring Assignment với fetch() để lấy dữ liệu từ API
// Chạy bằng lệnh: node fetch-api.js
// Lưu ý: Slide mẫu ghi https://api.example.com/foods (link giả lập).
// Ở đây dùng API thật jsonplaceholder.typicode.com/users để chạy ra kết quả.
// ============================================================

async function fetchUserData() {
    try {
        // Gửi yêu cầu lấy dữ liệu từ API (await: chờ phản hồi xong mới chạy tiếp)
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Kiểm tra xem server có trả về thành công không (HTTP 200-299)
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        // Chuyển dữ liệu JSON nhận được thành mảng các đối tượng JavaScript
        const users = await response.json();

        // Duyệt từng phần tử và dùng Destructuring để tách nhanh các thuộc tính cần dùng
        users.forEach(({ id, name, username, email, phone }) => {
            console.log(`ID: ${id}`);
            console.log(`Name: ${name}`);
            console.log(`Username: ${username}`);
            console.log(`Email: ${email}`);
            console.log(`Phone: ${phone}`);
            console.log("--------------------------------");
        });
    } catch (error) {
        // Bắt lỗi nếu mất mạng hoặc API bị lỗi
        console.error("Error fetching data:", error);
    }
}

// Gọi hàm để thực hiện lấy dữ liệu từ API
fetchUserData();
