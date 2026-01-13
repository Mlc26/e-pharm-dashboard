<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../../includes/Database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['name'])) {
    try {
        $db = Database::getInstance()->getConnection();
        // On ajoute 10 unités au produit sélectionné
        $query = "UPDATE products SET quantity = quantity + 10 WHERE name = :name";
        $stmt = $db->prepare($query);
        $stmt->execute(['name' => $data['name']]);

        echo json_encode(["status" => "success", "message" => "Stock mis à jour !"]);
    } catch (Exception $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
}