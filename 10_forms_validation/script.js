let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("#loginForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailError = document.querySelector("#emailError");
    const passwordError = document.querySelector("#passwordError");
    const resultMessage = document.querySelector("#resultMessage");

    const emailGroup = email.parentElement;
    const passwordGroup = password.parentElement;

    // Reset previous state
    emailError.textContent = "";
    passwordError.textContent = "";
    resultMessage.textContent = "";

    emailGroup.classList.remove("error", "success");
    passwordGroup.classList.remove("error", "success");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    let isValid = true;

    // Email validation
    if (!emailRegex.test(email.value)) {
        emailError.textContent = "Invalid email format";
        emailGroup.classList.add("error");
        isValid = false;
    } else {
        emailGroup.classList.add("success");
    }

    // Password validation
    if (!passwordRegex.test(password.value)) {
        passwordError.textContent =
            "Password must be 8+ chars, include A-Z, a-z, number & symbol";
        passwordGroup.classList.add("error");
        isValid = false;
    } else {
        passwordGroup.classList.add("success");
    }

    // Final result
    if (isValid) {
        resultMessage.style.color = "green";
        resultMessage.textContent = "✅ Everything is correct!";
    }
});