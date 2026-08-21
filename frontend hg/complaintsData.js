window.addEventListener('DOMContentLoaded', () => {
    loadAllViews();
});

function loadAllViews() {
    fetch('http://localhost:5000/api/complaints')
    .then(response => response.json())
    .then(res => {
        const mainBody = document.querySelector('body');
        const oldSection = document.getElementById('hackathonUnifiedSection');
        if(oldSection) oldSection.remove();

        if(res.success && res.data.length > 0) {
            const unifiedContainer = document.createElement('div');
            unifiedContainer.id = "hackathonUnifiedSection";
            unifiedContainer.style.padding = "20px";

            // भाग 1: स्टूडेंट कार्ड्स की लिस्ट
            let studentHTML = '<h2 style="margin: 20px 0; color: #00a896; border-bottom: 2px solid #00a896; padding-bottom: 5px;">👥 Live Submitted Reports (Student View):</h2>';
            res.data.forEach(item => {
                studentHTML += `
                    <div class="complaint-card" style="margin-bottom: 20px; border-left: 5px solid #00a896; padding: 15px; background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,0.1); border-radius: 4px;">
                        <h3>${item.category}</h3>
                        <p>${item.description}</p>
                        <p><span class="status pending" style="background: #ff9f43; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px;">${item.status}</span></p>
                        <p><span id="count-${item.id}">${item.supportCount}</span> students support this</p>
                        <button onclick="supportComplaint(${item.id})" class="support-btn" style="background-color: #00a896; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-top: 10px;">Support</button>
                    </div>
                `;
            });

            // भाग 2: एडमिन कंट्रोल ठीक नीचे एक लाइन से
            let adminHTML = '<h2 style="margin: 40px 0 20px 0; color: #ff4d4d; border-bottom: 2px solid #ff4d4d; padding-bottom: 5px;">🛡️ Admin Dashboard Control (Admin View):</h2>';
            res.data.forEach(item => {
                adminHTML += `
                    <div style="background: #fff; border-left: 5px solid #ff4d4d; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); border-radius: 4px;">
                        <h3>Category: ${item.category}</h3>
                        <p>${item.description}</p>
                        <p>Submitted By: <strong>${item.studentName}</strong></p>
                        <p>Status: <span id="status-admin-${item.id}" style="background: ${item.status === 'Resolved' ? '#28a745' : '#ff9f43'}; color: white; padding: 2px 6px; border-radius: 4px; font-size: 12px;">${item.status}</span></p>
                        <button onclick="resolveComplaint(${item.id})" style="background: #ff4d4d; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; margin-top: 5px;">Mark as Resolved</button>
                    </div>
                `;
            });

            unifiedContainer.innerHTML = studentHTML + adminHTML;
            mainBody.appendChild(unifiedContainer);
        }
    });
}

function supportComplaint(id) {
    fetch(`http://localhost:5000/api/complaints/${id}/support`, { method: 'POST' })
    .then(response => response.json())
    .then(data => {
        if(data.success) {
            document.getElementById(`count-${id}`).innerText = data.supportCount;
        }
    });
}

function resolveComplaint(id) {
    fetch(`http://localhost:5000/api/complaints/${id}/resolve`, { method: 'POST' })
    .then(response => response.json())
    .then(data => {
        if(data.success) {
            const statusLabel = document.getElementById(`status-admin-${id}`);
            if(statusLabel) {
                statusLabel.innerText = "Resolved";
                statusLabel.style.background = "#28a745";
            }
            alert("🎉 Status updated to Resolved in Backend!");
        }
    });
}