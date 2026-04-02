const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let errFirst = document.getElementById("errFirst");
    let errLast = document.getElementById("errLast");
    let errEmail = document.getElementById("errEmail");
    let errPass = document.getElementById("errPass");
    let errConfirm = document.getElementById("errConfirm");

    errFirst.innerText = "";
    errLast.innerText = "";
    errEmail.innerText = "";
    errPass.innerText = "";
    errConfirm.innerText = "";

    let isValid = true;

    if (firstName === "") {
        errFirst.innerText = "Không được để trống/Do not leave blank";
        isValid = false;
    }

    if (lastName === "") {
        errLast.innerText = "Không được để trống/Do not leave blank";
        isValid = false;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errEmail.innerText = "Email không hợp lệ/invalid email";
        isValid = false;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let checkEmail = users.some(user => user.email === email);
    if (checkEmail) {
        errEmail.innerText = "Email đã tồn tại/email already exists";
        isValid = false;
    }

    let passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passRegex.test(password)) {
        errPass.innerText = "Tối thiểu 8 ký tự, có hoa, thường, số/8 characters, uppercase, lowercase, numbers";
        isValid = false;
    }

    if (password !== confirmPassword) {
        errConfirm.innerText = "Không trùng password/do not match";
        isValid = false;
    }

    if (isValid) {
        let newUser = {
            firstName,
            lastName,
            email,
            password
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));
        window.location.href = "../login/login.html";
    }
});
