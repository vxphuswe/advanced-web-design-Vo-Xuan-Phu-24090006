// ============================================================
// BÀI 2: Destructuring Assignment với fetch() và hiển thị ra HTML
// API sử dụng: https://jsonplaceholder.typicode.com/users
// ============================================================

async function fetchFoodData() {
    const menuContainer = document.getElementById("food-menu");

    try {
        // Gửi yêu cầu lấy dữ liệu từ API
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Kiểm tra xem phản hồi có thành công không
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        // Chuyển dữ liệu JSON sang mảng đối tượng JS
        const foodData = await response.json();

        // Xóa dòng chữ "Đang tải dữ liệu..." trước khi đổ card
        menuContainer.innerHTML = "";

        // Duyệt qua từng phần tử và dùng Destructuring để tách thuộc tính
        foodData.forEach(({ id, name, email, phone, website }) => {
            // Tạo thẻ div làm card
            const card = document.createElement("div");
            card.className = "card";

            // Tạo nội dung HTML cho card (đã sửa lỗi thừa dấu $ trước ${email} trên slide)
            card.innerHTML = `
                <span class="badge">#${id}</span>
                <h2>${name}</h2>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>SĐT:</strong> ${phone}</p>
                <p><strong>Web:</strong> ${website}</p>
            `;

            // Gắn card vừa tạo vào khung #food-menu
            menuContainer.appendChild(card);
        });
    } catch (error) {
        console.error("Error fetching data:", error);
        menuContainer.innerHTML = `<p class="status error">Không tải được dữ liệu từ API. Vui lòng thử lại.</p>`;
    }
}

// Chạy hàm ngay khi tài liệu HTML đã sẵn sàng
document.addEventListener("DOMContentLoaded", fetchFoodData);
