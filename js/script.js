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

const themeButton = document.createElement("button");

themeButton.innerHTML = "☀️";
themeButton.className = "theme-button";

document.body.appendChild(themeButton);

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.innerHTML = "🌙";
    } else {
        themeButton.innerHTML = "☀️";
    }
});
