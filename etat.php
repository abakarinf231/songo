<?php

header("Content-Type: application/json");

if (!file_exists("partie.json")) {
    echo json_decode([
        "succes" => false,
        "message" => "Fichier introuvable"
    ]);
    exit;
}

$partie = json_decode(file_get_contents("partie.json"), true);

echo json_encode($partie);

?>