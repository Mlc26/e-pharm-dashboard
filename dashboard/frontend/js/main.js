// 1. Fonction pour les petits compteurs (Patients, Médicaments, etc.)
async function loadPharmacyStats() {
    try {
        const response = await fetch('../backend/api/dashboard/stats.php');
        const result = await response.json();
        if (result.status === "success") {
            document.getElementById('stat-patients').textContent = result.data.patients;
            document.getElementById('stat-suppliers').textContent = result.data.suppliers;
            document.getElementById('stat-pharmacies').textContent = result.data.pharmacies;
            document.getElementById('stat-meds').textContent = result.data.meds;
        }
    } catch (error) {
        console.error("Erreur stats:", error);
    }
}

// 2. Fonction pour le graphique (Ventes)
async function loadSalesChart() {
    try {
        const response = await fetch('../backend/api/dashboard/sales_data.php');
        const result = await response.json();
        if (result.status === "success") {
            const labels = result.data.map(item => item.month);
            const totals = result.data.map(item => item.total);

            const ctx = document.getElementById('salesChart').getContext('2d');
          new Chart(ctx, {
    type: 'line',
    data: {
        labels: labels,
        datasets: [{
            label: 'Ventes 2026',
            data: totals,
            borderColor: '#2ecc71',
            backgroundColor: 'rgba(46, 204, 113, 0.2)',
            borderWidth: 3,
            fill: true,
            tension: 0.4 // Pour faire une jolie courbe arrondie
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false, // Permet au graphique de s'étirer
        scales: {
            y: { beginAtZero: true }
        }
    }
});
        }
    } catch (error) {
        console.error("Erreur graphique:", error);
    }
}

// 3. LA NOUVELLE FONCTION POUR LE STOCK (Place-la ici)
async function loadLowStock() {
    try {
        const response = await fetch('../backend/api/dashboard/low_stock.php');
        const result = await response.json();

        if (result.status === "success") {
            const tableBody = document.getElementById('low-stock-table');
            tableBody.innerHTML = ''; 

            result.data.forEach(item => {
                const row = `
                    <tr style="border-bottom: 1px solid #eee;">
                        <td style="padding: 10px;">${item.name}</td>
                        <td style="padding: 10px;"><strong>${item.quantity}</strong></td>
                        <td style="padding: 10px;"><span style="background: #ffd7d7; color: #e74c3c; padding: 4px 12px; border-radius: 20px; font-size: 0.8em; font-weight: bold;">Réapprovisionner</span></td>
                             <button onclick="restockProduct('${item.name}')" style="background: #2ecc71; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.8em;">
                               +10 Stock
                             </button>  
                    </tr>
                `;
                tableBody.innerHTML += row;
            });
        }
    } catch (error) { console.error("Erreur stock:", error); }
}

// 4. LANCEMENT GLOBAL (Ajoute loadLowStock ici)
document.addEventListener('DOMContentLoaded', () => {
    loadPharmacyStats();
    loadSalesChart();
    loadLowStock(); // <--- Très important d'ajouter cette ligne !
});
async function restockProduct(productName) {
    if (!confirm(`Voulez-vous ajouter 10 unités à : ${productName} ?`)) return;

    try {
        const response = await fetch('../backend/api/dashboard/restock.php', {
            method: 'POST',
            headers: { 'Content-Type:': 'application/json' },
            body: JSON.stringify({ name: productName })
        });
        
        const result = await response.json();
        if (result.status === "success") {
            alert("Réapprovisionnement réussi !");
            loadLowStock(); // On rafraîchit le tableau
            loadPharmacyStats(); // On rafraîchit aussi le compteur global de médicaments
        }
    } catch (error) {
        console.error("Erreur réapprovisionnement:", error);
    }
}
async function makeOrder() {
    const name = document.getElementById('order-name').value;
    const qty = document.getElementById('order-qty').value;

    if (!name || !qty) return alert("Remplis les champs !");

    const response = await fetch('../backend/api/dashboard/add_order.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, qty: qty })
    });

    const result = await response.json();
    if (result.status === "success") {
        alert("Vente enregistrée !");
        // On rafraîchit tout pour voir l'impact
        loadLowStock();
        loadPharmacyStats();
        // Optionnel : recharger le graphique si on a le temps
        location.reload(); 
    }
}