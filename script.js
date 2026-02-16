document.addEventListener('DOMContentLoaded', () => {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptBtn');
    const declineBtn = document.getElementById('declineBtn');
    const resetCookieBtn = document.getElementById('resetCookieBtn');

    const getCookie = (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
    };

    const setCookie = (name, value, days) => {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/";
    };

    if (!getCookie('cookieConsent')) {
        setTimeout(() => {
            cookieBanner.classList.add('slide-in');
        }, 100);
    } else {
        cookieBanner.style.display = 'none';
    }

    const closeBanner = (status) => {
        cookieBanner.classList.remove('slide-in');
        cookieBanner.classList.add('slide-out');

        setCookie('cookieConsent', status, 365);

        setTimeout(() => {
            cookieBanner.style.display = 'none';
        }, 500);
    };

    acceptBtn.addEventListener('click', () => closeBanner('accepted'));
    declineBtn.addEventListener('click', () => closeBanner('declined'));

    resetCookieBtn.addEventListener('click', () => {
        setCookie('cookieConsent', '', -1); 
        
        cookieBanner.style.display = 'flex';
        cookieBanner.classList.remove('slide-out');
        
        void cookieBanner.offsetWidth; 
        
        cookieBanner.classList.add('slide-in');
    });
});