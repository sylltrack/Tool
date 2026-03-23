const PHONE_KEYWORDS = ['phone', 'mobile', 'number', 'tel', 'contact'];
const LOGIN_KEYWORDS = ['login', 'sign in', 'get started', 'sign up', 'register', 'login / register'];
const OTP_KEYWORDS = ['otp', 'get', 'send', 'continue', 'proceed', 'next', 'verify'];

function runAutoFill() {
    chrome.storage.local.get(['savedPhone'], (data) => {
        const phone = data.savedPhone;
        if (!phone) return;

        let phoneInput = findPhoneField();

        if (phoneInput && isVisible(phoneInput)) {
            // Agar phone field dikh raha hai toh bhar do
            if (phoneInput.value !== phone) {
                console.log("🎯 Filling Phone Number...");
                fillValue(phoneInput, phone);
                setTimeout(() => clickButton(OTP_KEYWORDS), 1000);
            }
        } else {
            // Agar phone field nahi hai, toh Login/Sign-in dhoondo
            clickButton(LOGIN_KEYWORDS, true); 
        }
    });
}

function findPhoneField() {
    const inputs = document.querySelectorAll('input');
    for (let input of inputs) {
        const props = (input.name + input.id + input.placeholder + input.getAttribute('aria-label') + input.className).toLowerCase();
        if (input.type === 'tel' || PHONE_KEYWORDS.some(k => props.includes(k)) || (input.maxLength === 10 && input.type !== 'password')) {
            return input;
        }
    }
    return null;
}

function fillValue(element, value) {
    element.focus();
    element.value = value;
    ['input', 'change', 'blur'].forEach(e => element.dispatchEvent(new Event(e, { bubbles: true })));
}

function clickButton(keywords, onlyIfNoPhone = false) {
    if (onlyIfNoPhone && findPhoneField()) return;
    const elements = document.querySelectorAll('button, a, input[type="button"], span, div[role="button"]');
    for (let el of elements) {
        const text = (el.innerText || el.value || "").toLowerCase().trim();
        if (keywords.some(k => text === k || text.includes(k)) && isVisible(el)) {
            el.click();
            return true;
        }
    }
}

function isVisible(el) {
    return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
}

setInterval(runAutoFill, 1500);
