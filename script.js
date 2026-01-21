function generatePortfolio() {
    let name = document.getElementById("name").Value;
    if (name === "") {
        alert("Please enter your name");
        return;
    }
    document.getElementById("portfolio").innerHTML = `
        <h2>Portfolio for ${name}</h2>
        <p>Welcome to your AI-generated portfolio!</p>
    `;
}