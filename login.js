// Divs
let login = document.getElementById("login");
let forget = document.getElementById("forget");
let create = document.getElementById("create");

// Buttons
let loginBtn = document.getElementById("loginBtn");
let resetBtn = document.getElementById("resetBtn");
let createBtn = document.getElementById("createBtn");

// Inputs
let name_login = document.getElementById("user_name");
let pasword_login = document.getElementById("password");
let name_forget = document.getElementById("user");
let password_forget = document.getElementById("pass");
let name_create = document.getElementById("usern");
let password_create = document.getElementById("passw");
let age_create = document.getElementById("age");
let phone_create = document.getElementById("num");

// Links
let forgetlink = document.getElementById("forget1");
let loglink = document.getElementById("log");
let havent1 = document.getElementById("new1");
let havent2 = document.getElementById("new2");
let havent3 = document.getElementById("new3");

// Events
forgetlink.addEventListener("click", (e) => {
    e.preventDefault();
    login.classList.add("hidden");
    create.classList.add("hidden");
    forget.classList.remove("hidden");
});

havent1.addEventListener("click", (e) => {
    e.preventDefault();
    login.classList.add("hidden");
    create.classList.remove("hidden");
    forget.classList.add("hidden");
});
havent2.addEventListener("click", (e) => {
    e.preventDefault();
    login.classList.add("hidden");
    create.classList.remove("hidden");
    forget.classList.add("hidden");
});
havent3.addEventListener("click", (e) => {
    e.preventDefault();
    login.classList.add("hidden");
    create.classList.remove("hidden");
    forget.classList.add("hidden");
});

loglink.addEventListener("click", (e) => {
    e.preventDefault();
    login.classList.remove("hidden");
    create.classList.add("hidden");
    forget.classList.add("hidden");
});

// Login
loginBtn.addEventListener("click", () => {
    let nam = name_login.value.trim();
    let pass = pasword_login.value.trim();

    let savedName = localStorage.getItem("username");
    let savedPass = localStorage.getItem("password");

    if (savedName && savedPass) {
        if (nam === savedName && pass === savedPass) {
            Swal.fire({
                title: "Welcome Back, " + savedName + " !",
                confirmButtonText: "Thanks",
                icon: "success",
                background: "#4e1425",
                color: "#fff",
                confirmButtonColor: "#165c6d",
                draggable: true
            });
        } else {
            Swal.fire({
                title: "Invalid username or password",
                icon: "error",
                background: "#4e1425",
                color: "#fff",
                confirmButtonColor: "#165c6d",
                draggable: true
            });
        }
    } else {
        Swal.fire({
            title: "Please Create a new account first",
            icon: "warning",
            background: "#4e1425",
            color: "#fff",
            confirmButtonColor: "#165c6d",
            draggable: true
        });
    }

    name_login.value = "";
    pasword_login.value = "";
    name_create.value = "";
    password_create.value = "";
    age_create.value = "";
    phone_create.value = "";
    name_forget.value = "";
    password_forget.value = "";
});

// Create
createBtn.addEventListener("click", () => {
    let newUser = name_create.value.trim();
    let newPass = password_create.value.trim();
    let newAge = age_create.value.trim();
    let newPhone = phone_create.value.trim();

    if (newUser !== "" && newPass !== "") {
        localStorage.setItem("username", newUser);
        localStorage.setItem("password", newPass);
        localStorage.setItem("age", newAge);
        localStorage.setItem("phone", newPhone);

        Swal.fire({
            title: "Account Created succesfully",
            confirmButtonText: "OK",
            icon: "success",
            background: "#4e1425",
            color: "#fff",
            confirmButtonColor: "#165c6d",
            draggable: true
        });
    } else {
        Swal.fire({
            title: "Please Enter a valid info",
            icon: "warning",
            background: "#4e1425",
            color: "#fff",
            confirmButtonColor: "#165c6d",
            draggable: true
        });
    }

    name_login.value = "";
    pasword_login.value = "";
    name_create.value = "";
    password_create.value = "";
    age_create.value = "";
    phone_create.value = "";
    name_forget.value = "";
    password_forget.value = "";
});

// Forget
resetBtn.addEventListener("click", () => {
    let enteredUser = name_forget.value.trim();
    let newPass = password_forget.value.trim();

    let savedName = localStorage.getItem("username");

    if (savedName) {
        if (enteredUser === savedName) {
            localStorage.setItem("password", newPass);

            Swal.fire({
                title: "Password has been reset succesfully",
                confirmButtonText: "OK",
                icon: "success",
                background: "#4e1425",
                color: "#fff",
                confirmButtonColor: "#165c6d",
                draggable: true
            });
        } else {
            Swal.fire({
                title: "No Account Found, Please create one first",
                confirmButtonText: "OK",
                icon: "warning",
                background: "#4e1425",
                color: "#fff",
                confirmButtonColor: "#165c6d",
                draggable: true
            });
        }
    }

    name_login.value = "";
    pasword_login.value = "";
    name_create.value = "";
    password_create.value = "";
    age_create.value = "";
    phone_create.value = "";
    name_forget.value = "";
    password_forget.value = "";
});


