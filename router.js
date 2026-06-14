function router() {
    const app = document.getElementById("app");

    switch(location.hash) {
        case "#products":
            showProducts();
            break;

        case "#about":
            app.innerHTML =
                "<h2>About Us</h2><p>Simple E-commerce Website</p>";
            break;

        default:
            app.innerHTML =
                "<h2>Welcome to Our Store</h2>";
    }
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);