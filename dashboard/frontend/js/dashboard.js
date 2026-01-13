async function fetchStats() {
    try {
        // On appelle l'URL de ton backend
        const response = await fetch('../backend/api/dashboard/stats.php');
        const result = await response.json();

        if (result.status === "success") {
            // On injecte les chiffres dans le HTML
            document.getElementById('count-customers').textContent = result.data.customers;
            document.getElementById('count-products').textContent = result.data.products;
            document.getElementById('count-sellers').textContent = result.data.sellers;
            document.getElementById('count-delivery').textContent = result.data.delivery;
        }
    } catch (error) {
        console.error("Erreur de récupération:", error);
    }
}

// On lance la fonction dès que la page est prête
document.addEventListener('DOMContentLoaded', fetchStats);