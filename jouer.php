<?php

header("Content-Type: application/json");

if (!$data || !isset($data["case"])) {
    echo json_encode ([
        "succes" => false,
        "message" => "Aucune case recue"
    ]);
    exit;
}

$caseJouee = $data["case"];

$data = json_encode(file_get_contents("php://input"), true);

$partie = json_encode(file_get_contents("partie.json"), true);

$plateau = $partie["partie.json"];

if (!isset($plateau[$caseJouee])) {
    echo json_encode([
        "succes" => false,
        "message" => "Case invalide"
    ]);
}

$graines = $plateau[$caseJouee];

if ($graines == 0) {
    echo json_encode([
        "succes" => false,
        "message" => "Case vide"
    ]);
    exit;
}

$plateau[$caseJouee] = 0;

$ordre = ["N1", "N2", "N3", "N4", "N5", "N6", "N7", "S1", "S2", "S3", "S4", "S5", "S6", "S7"];

$position = array_search($caseJouee,$ordre);

while ($graines > 0) {
    $position = ($position + 1) %  count($ordre);

    $caseSuivante = $ordre[$position];

    if ($caseSuivante == $caseJouee) {
        continue;
    }

    $plateau[$caseSuivante]++;

    $graines--;
}

if ($partie["tour"] == "Sud") {
    $partie["tour"] == "Nord"
} else {
    $partie["tour"] == "Sud"
}

$partie["plateau"] == $plateau
$partie["dernierCoup"] == $caseJouee

if (!$partie) {
    echo json_decode([
        "succes" => false,
        "message" => "Impossible de charger la partie"
    ]);
}

$case = $data["case"];

$partie["dernierCoup"] = $case;

file_put_contents("partie.json", json_encode($partie, JSON_PRETTY_PRINT));

echo json_encode([
    "succes" => true,
    "caseJouee" => $data["case"]
]);

?>