let issues = JSON.parse(localStorage.getItem("issues")) || [];

// GO ADMIN
function goToAdmin() {
    window.location.href = "login.html";
}

// LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "vikas@123" && pass === "vikas123") {
        localStorage.setItem("admin", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Login");
    }
}

// LOCATION
function selectLocation() {
    let random = Math.floor(Math.random() * 1000);
    document.getElementById("location").value = "Area-" + random;
}

// SUBMIT
function submitIssue() {
    let email = document.getElementById("email").value;
    let location = document.getElementById("location").value;
    let file = document.getElementById("image").files[0];

    if (!email || !location || !file) {
        alert("Fill all fields");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(e) {
        issues.push({
            email,
            location,
            image: e.target.result,
            status: "Pending"
        });

        localStorage.setItem("issues", JSON.stringify(issues));

        alert("Submitted!");
    };

    reader.readAsDataURL(file);
}

// LOAD DASHBOARD
function loadIssues() {
    let container = document.getElementById("issues");

    issues.forEach((i, index) => {
        container.innerHTML += `
        <div class="card">
            <p>${i.location}</p>
            <p>${i.email}</p>
            <img src="${i.image}">
            <p class="status ${i.status}">${i.status}</p>
            <button onclick="resolve(${index})">Resolve</button>
        </div>
        `;
    });
}

// RESOLVE
function resolve(index) {
    alert("Email sent: Problem resolved");
    issues[index].status = "Resolved";
    localStorage.setItem("issues", JSON.stringify(issues));
    location.reload();
}

// AUTO LOAD
window.onload = function () {
    if (document.getElementById("issues")) loadIssues();
};