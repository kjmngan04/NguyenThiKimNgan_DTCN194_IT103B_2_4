document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registerForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value;

        let errEmail = document.getElementById("errEmail");
        let errPass = document.getElementById("errPass");

        errEmail.innerText = "";
        errPass.innerText = "";

        let isValid = true;

        if (email === "") {
            errEmail.innerText = "Email không được để trống";
            isValid = false;
        }

        if (password === "") {
            errPass.innerText = "Password không được để trống";
            isValid = false;
        }

        if (!isValid) return;
        let users = JSON.parse(localStorage.getItem("users")) || [];

        let user = users.find(u => u.email === email && u.password === password);
        if (!user) {
            errPass.innerText = "Email hoặc Password không đúng";
            return;
        }
        localStorage.setItem("currentUser", JSON.stringify(user));

        window.location.href = "../home page/style.html";
    });
});
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
    window.location.href = "../home page/style.html";
}

