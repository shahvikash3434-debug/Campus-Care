document.getElementById('complaintForm').addEventListener('submit', function(event) {
    event.preventDefault(); // पेज को रीलोड होने से रोकने के लिए

    // चेक करना कि छात्र अपनी पहचान छुपाना चाहता है या नहीं
    const isAnonymous = document.getElementById('anonymous').checked;

    // हैकथॉन डेमो के लिए डेटा तैयार करना
    // (अगर आपके फॉर्म में टाइटल या डिस्क्रिप्शन इनपुट बॉक्स हैं, तो उनकी वैल्यू यहाँ जोड़ सकते हैं)
    const complaintData = {
        studentName: isAnonymous ? "Anonymous" : "Test Student",
        rollNumber: "CAMPUS123",
        category: "Hostel/Wi-Fi Issues", // डमी केटेगरी
        description: "Wi-Fi is not working properly in the hostel rooms since yesterday." // डमी डिस्क्रिप्शन
    };

    console.log("बैकएंड में शिकायत भेजी जा रहा है:", complaintData);

    // बैकएंड सर्वर पर डेटा पोस्ट करना
    fetch('http://localhost:5000/api/complaints', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(complaintData)
    })
    .then(response => response.json())
    .then(data => {
        console.log("बैकएंड का जवाब:", data);
        if (data.success) {
            alert("🚀 शिकायत सफलतापूर्वक दर्ज हो गई है!");
            // शिकायत दर्ज होने के बाद सीधे 'All Complaints' वाले पेज पर भेजने के लिए:
            window.location.href = "complaints.html"; 
        } else {
            alert("❌ शिकायत दर्ज नहीं हो पाई: " + data.error);
        }
    })
    .catch(error => {
        console.error("Error:", error);
        alert("❌ सर्वर कनेक्ट नहीं हुआ! चेक करें कि बैकएंड टर्मिनल में चल रहा है या नहीं।");
    });
});