function hello() {

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let key = "AYAN-";

    for (let i = 0; i < 32; i++) {
        key += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById("apikey").innerHTML =
        "<h2>" + key + "</h2>";

}

function copyKey() {

    const text = document.getElementById("apikey").innerText;

    if (!text) {
        alert("Generate API Key First");
        return;
    }

    navigator.clipboard.writeText(text);

    alert("API Key Copied 😎");

}