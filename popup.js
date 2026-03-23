// Tab Switching Logic
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab, .page').forEach(el => el.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
    });
});

// Load Saved Phone
chrome.storage.local.get(['savedPhone'], (res) => {
    if(res.savedPhone) {
        document.getElementById('phoneShowNum').innerText = res.savedPhone;
        document.getElementById('phone').value = res.savedPhone;
    }
});

// Edit & Save Phone
document.getElementById('editPhoneBtn').addEventListener('click', () => {
    document.getElementById('phoneDisplay').style.display = 'none';
    document.getElementById('phoneEdit').style.display = 'block';
});

document.getElementById('savePhoneBtn').addEventListener('click', () => {
    const num = document.getElementById('phone').value;
    if(num.length === 10) {
        chrome.storage.local.set({savedPhone: num}, () => {
            document.getElementById('phoneShowNum').innerText = num;
            document.getElementById('phoneDisplay').style.display = 'flex';
            document.getElementById('phoneEdit').style.display = 'none';
        });
    } else { alert("Please enter 10 digits"); }
});

// "GO" Button - Open multiple sites
document.getElementById('goBtn').addEventListener('click', () => {
    // Yahan aap apni default sites ki list daal sakte hain
    const sites = ["https://www.pw.live/login", "https://app.unacademy.com/login"];
    
    sites.forEach(url => {
        chrome.tabs.create({ url: url });
    });
    
    document.getElementById('status').innerText = "🚀 Opening sites and Auto-filling...";
});
