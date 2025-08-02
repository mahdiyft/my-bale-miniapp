window.Bale.WebApp.ready().then(() => {
    // safe to access window.Bale.WebApp and call methods here
    window.Bale.WebApp.openInvoice("123456");
    // After ready, you can safely access user info
    const welcomEl = document.querySelector('.user_info');

    // Use initDataUnsafe to get user info according to docs
    const user = window.Bale.WebApp.initDataUnsafe.user;
    console.log("user:", user)
    const userName = user ? user.first_name : 'Guest';

    welcomEl.innerHTML = `Welcome ${userName}`;
});