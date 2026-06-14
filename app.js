function showProducts() {

    const app = document.getElementById("app");

    let html = "<h2>Products</h2>";

    products.forEach(product => {
        html += `
            <div>
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
            </div>
        `;
    });

    app.innerHTML = html;
}