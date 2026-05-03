let allTopics = [];

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {

      // ✅ store login session
      localStorage.setItem("user", email);

      document.getElementById("loginBox").style.display = "none";
      document.getElementById("signupBox").style.display = "none";
      document.getElementById("main").style.display = "block";
      document.getElementById("userDisplay").textContent = email;

      loadTopics();
    } else {
      alert(data.message || "Invalid login");
    }
  });
}
// LOAD TOPICS
function loadTopics() {
  fetch("/topics")
    .then(res => res.json())
    .then(data => {
      allTopics = data;
      renderTopics(data);
    });
}

// RENDER UI
function renderTopics(data) {
  const container = document.getElementById("topicsContainer");
  container.innerHTML = "";

  data.forEach(t => {
    container.innerHTML += `
      <div class="card">
        <h3>${t.title}</h3>
        <p style="font-size: 14px; color: #666; margin: 5px 0;"><b>Domain:</b> ${t.domain}</p>
        <p>${t.short}</p>
        <a class="button" href="/topic/${t.id}">Read More</a>
      </div>
    `;
  });
}

// SEARCH FEATURE
function searchTopics() {
  const value = document.getElementById("searchBox").value.toLowerCase();

  const filtered = allTopics.filter(t =>
    t.title.toLowerCase().includes(value) ||
    t.domain.toLowerCase().includes(value)
  );

  renderTopics(filtered);
}

// ROUTING TO NODE PAGE
function openTopic(id) {
  window.location.href = "/topic/" + id;
}
function showSignup() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("signupBox").style.display = "block";
}

function showLogin() {
  document.getElementById("signupBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

function signup() {
  const email = document.getElementById("newEmail").value;
  const password = document.getElementById("newPassword").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (!email || !password) {
    alert("Please enter both email and password");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match");
    return;
  }

  fetch("/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert("Signup successful! Please login with your credentials.");

      // Clear signup form
      document.getElementById("newEmail").value = "";
      document.getElementById("newPassword").value = "";
      document.getElementById("confirmPassword").value = "";

      // Redirect to login page
      showLogin();
      
      // Pre-fill email in login form
      document.getElementById("email").value = email;
      document.getElementById("password").value = "";
    } else {
      alert(data.message || "Signup failed");
    }
  });
}
window.onload = function () {
  const user = localStorage.getItem("user");

  if (user) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("signupBox").style.display = "none";
    document.getElementById("main").style.display = "block";
    document.getElementById("userDisplay").textContent = user;
    loadTopics();
  } else {
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("signupBox").style.display = "none";
    document.getElementById("main").style.display = "none";
  }
};

function logout() {
  localStorage.removeItem("user");
  location.reload();
}