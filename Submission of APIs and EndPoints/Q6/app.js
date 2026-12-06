(function () {
  const apiUrl = "http://localhost:3006/users";
  const form = document.getElementById("registration-form");
  const message = document.getElementById("registration-message");

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const name = document.getElementById("user-name").value.trim();
    const email = document.getElementById("user-email").value.trim().toLowerCase();
    const password = document.getElementById("user-password").value;

    if (!name || !email || !password) {
      message.className = "status error";
      message.textContent = "Please fill in all fields.";
      return;
    }

    message.className = "status";
    message.textContent = "Checking email…";
    try {
      // Check the Q6 users collection before posting a new record.
      const existingUsers = await axios.get(apiUrl, { params: { email: email } });
      if (existingUsers.data.length > 0) {
        message.className = "status error";
        message.textContent = "Email already registered.";
        return;
      }

      await axios.post(apiUrl, { name: name, email: email, password: password });
      message.className = "status success";
      message.textContent = "Registration successful.";
      form.reset();
    } catch (error) {
      message.className = "status error";
      message.textContent = "Registration failed. Check JSON Server on port 3006 and try again.";
    }
  });
})();
