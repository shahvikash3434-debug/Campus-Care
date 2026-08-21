let form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    let emailOrMobile = document.getElementById("emailOrMobile").value;
    let password = document.getElementById("loginPassword").value;

    // सिर्फ हैकथॉन डेमो के लिए - ईमेल/मोबाइल और पासवर्ड डालते ही तुरंत लॉगिन कराने के लिए
    if (emailOrMobile && password) {
        alert("Login successful! Redirecting...");
        
        // लॉगिन होने के बाद यूजर को सीधे शिकायत वाले पेज (Report Issues) पर भेजने के लिए
        window.location.href = "complaints.html"; 
    } else {
        alert("Please enter both Email/Mobile and Password.");
    }
});
