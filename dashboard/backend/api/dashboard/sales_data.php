<?php
header('Content-Type: application/json');
// Simuler des données si la table orders est vide pour voir le graphique
$data = [
    ["month" => "Jan", "total" => 12],
    ["month" => "Feb", "total" => 19],
    ["month" => "Mar", "total" => 3],
    ["month" => "Apr", "total" => 5],
    ["month" => "May", "total" => 2]
];
echo json_encode(["status" => "success", "data" => $data]);