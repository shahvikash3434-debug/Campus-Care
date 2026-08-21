document.getElementById('registerForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    const role = document.querySelector('input[name="role"]:checked').value;

    fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentName: fullname, email: email, rollNumber: mobile, category: role })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("🎉 Registration successful! Moving to login...");
            window.location.href = "login.html";
        }
    });
});