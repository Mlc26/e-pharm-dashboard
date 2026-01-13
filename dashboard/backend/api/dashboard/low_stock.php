<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../../includes/Database.php';

try {
    $db = Database::getInstance()->getConnection();
    
    // On récupère les produits dont la quantité est inférieure à 10
    $query = "SELECT name, quantity FROM products WHERE quantity < 10 ORDER BY quantity ASC LIMIT 5";
    $stmt = $db->query($query);
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["status" => "success", "data" => $products]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}