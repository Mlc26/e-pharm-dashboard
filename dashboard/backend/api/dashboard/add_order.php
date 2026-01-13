<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../../includes/Database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['name']) && isset($data['qty'])) {
    try {
        $db = Database::getInstance()->getConnection();
        
        // 1. Récupérer le prix du produit
        $stmt = $db->prepare("SELECT price FROM products WHERE name = :name");
        $stmt->execute(['name' => $data['name']]);
        $product = $stmt->fetch();
        $total = $product['price'] * $data['qty'];

        // 2. Insérer la commande
        $stmt = $db->prepare("INSERT INTO orders (product_name, quantity, total_price) VALUES (:name, :qty, :total)");
        $stmt->execute(['name' => $data['name'], 'qty' => $data['qty'], 'total' => $total]);

        // 3. Diminuer le stock
        $stmt = $db->prepare("UPDATE products SET quantity = quantity - :qty WHERE name = :name");
        $stmt->execute(['qty' => $data['qty'], 'name' => $data['name']]);

        echo json_encode(["status" => "success"]);
    } catch (Exception $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
}