document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".formContainer") || document.querySelector("form");
  if (!form) return;

  const isLogin = document.title.toLowerCase().includes("login");
  const status = document.createElement("p");
  status.className = "demo-message";
  form.appendChild(status);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const username = document.getElementById("username");

    if (!email || !password) return;

    if (isLogin) {
      const saved = JSON.parse(localStorage.getItem("vortexDemoUser") || "null");
      if (!saved) {
        status.textContent = "No demo account found. Create an account first.";
        return;
      }
      if (saved.email !== email.value.trim() || saved.password !== password.value) {
        status.textContent = "Email or password is incorrect for this demo account.";
        return;
      }
      localStorage.setItem("vortexLoggedIn", "true");
      localStorage.setItem("vortexUsername", saved.username);
      window.location.href = "index.html";
      return;
    }

    if (!username || !username.value.trim()) return;
    const user = {
      username: username.value.trim(),
      email: email.value.trim(),
      password: password.value
    };
    localStorage.setItem("vortexDemoUser", JSON.stringify(user));
    localStorage.setItem("vortexLoggedIn", "true");
    localStorage.setItem("vortexUsername", user.username);
    status.textContent = "Account created successfully. Redirecting...";
    setTimeout(() => { window.location.href = "index.html"; }, 500);
  });
});