<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../../includes/Database.php';

try {
    $db = Database::getInstance()->getConnection();

    // On récupère les données
    $patients = $db->query("SELECT COUNT(*) FROM customers")->fetchColumn();
    $suppliers = $db->query("SELECT COUNT(*) FROM suppliers")->fetchColumn();
    $pharmacies = $db->query("SELECT COUNT(*) FROM pharmacies")->fetchColumn();
    $products = $db->query("SELECT COUNT(*) FROM products")->fetchColumn();

    echo json_encode([
        "status" => "success",
        "data" => [
            "patients" => (int)$patients,
            "suppliers" => (int)$suppliers,
            "pharmacies" => (int)$pharmacies,
            "meds" => (int)$products
        ]
    ]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}