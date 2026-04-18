const registerForm = document.querySelector(".register-form-box form");
const loginForm = document.querySelector(".login-form-box form");

// REGISTER
registerForm?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const inputs = registerForm.querySelectorAll("input");

    const data = {
        name: inputs[0].value,
        email: inputs[1].value,
        password: inputs[2].value
    };

    // backend рүү явуулах (хэрвээ ашиглаж байгаа бол)
    try {
        const res = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        alert(result.message);

        // 👉 INDEX руу шилжих
        window.location.href = "index.html";

    } catch (err) {
        alert("Алдаа гарлаа");
    }
});


// LOGIN
loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const inputs = loginForm.querySelectorAll("input");

    const data = {
        email: inputs[0].value,
        password: inputs[1].value
    };

    try {
        const res = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        alert(result.message);

        if (result.user) {
            localStorage.setItem("user", JSON.stringify(result.user));

            // 👉 INDEX руу шилжих
            window.location.href = "index.html";
        }

    } catch (err) {
        alert("Алдаа гарлаа");
    }
});