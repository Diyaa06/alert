const notifications = [
    "🔐 Login Successful",
    "📧 New Emails",
    "📅 Meeting in 10 Minutes",
    "💬 New Message",
    "🔋 Battery Fully Charged"
];

document.getElementById("btn").addEventListener("click", () => {

    let i = 0;

    const id = setInterval(() => {

        alert(notifications[i]);

        i++;

        if (i === notifications.length) {
            clearInterval(id);
        }

    }, 3000);

});

