// ===== NÚT QUAY LÊN ĐẦU TRANG =====

const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.className = "top-button";

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ===== LỜI CHÀO THEO THỜI GIAN =====

const hour = new Date().getHours();

let greeting;

if (hour < 12) {
    greeting = "Chào buổi sáng!";
} else if (hour < 18) {
    greeting = "Chào buổi chiều!";
} else {
    greeting = "Chào buổi tối!";
}

console.log(greeting + " Chào mừng bạn đến với website của Minh.");
// ===== DARK / LIGHT MODE =====


// ===== LƯU VÀ DUY TRÌ CHẾ ĐỘ SÁNG / TỐI =====

document.addEventListener("DOMContentLoaded", function () {

    const themeButton = document.querySelector(".theme-button");

    // Lấy chế độ đã lưu
    const savedTheme = localStorage.getItem("websiteTheme") || "dark";

    // Áp dụng chế độ đã lưu
    document.body.classList.toggle(
        "light-mode",
        savedTheme === "light"
    );

    // Cập nhật biểu tượng nút
    if (themeButton) {
        themeButton.textContent =
            savedTheme === "light" ? "☀️" : "🌙";

        // Chuyển đổi giao diện khi nhấn nút
        themeButton.addEventListener("click", function () {

            const isLight = document.body.classList.toggle("light-mode");

            // Lưu lựa chọn vào trình duyệt
            localStorage.setItem(
                "websiteTheme",
                isLight ? "light" : "dark"
            );

            // Cập nhật biểu tượng
            themeButton.textContent = isLight ? "☀️" : "🌙";

        });
    }

});


