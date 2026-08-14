<?php
require '../includes/db.php';
require '../includes/auth.php';
require '../includes/cors.php';
header('Content-Type: application/json');

$allowedCollections = ['products', 'services', 'gallery', 'trusted_logos', 'reviews', 'blog', 'success_stories', 'site_settings', 'page_content'];
$collection = $_GET['collection'] ?? '';
if (!in_array($collection, $allowedCollections, true)) {
    http_response_code(400);
    die(json_encode(['error' => 'Invalid content collection']));
}

$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'GET') {
    $stmt = $pdo->prepare('SELECT item_key, payload, sort_order FROM content_items WHERE collection_name = ? ORDER BY sort_order, item_key');
    $stmt->execute([$collection]);
    $items = array_map(function ($row) {
        $payload = json_decode($row['payload'], true);
        return array_merge(['key' => $row['item_key'], 'sort_order' => (int)$row['sort_order']], is_array($payload) ? $payload : []);
    }, $stmt->fetchAll());
    echo json_encode($items);
    exit;
}

requireAdmin();
$input = json_decode(file_get_contents('php://input'), true) ?: [];

if ($method === 'PUT') {
    $key = trim($input['key'] ?? '');
    $payload = $input['payload'] ?? null;
    if ($key === '' || !is_array($payload)) {
        http_response_code(422);
        die(json_encode(['error' => 'A key and object payload are required']));
    }
    $sortOrder = (int)($input['sort_order'] ?? 0);
    $stmt = $pdo->prepare('INSERT INTO content_items (collection_name, item_key, payload, sort_order) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE payload = VALUES(payload), sort_order = VALUES(sort_order)');
    $stmt->execute([$collection, $key, json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), $sortOrder]);
    echo json_encode(['success' => true]);
    exit;
}

if ($method === 'DELETE') {
    $key = trim($_GET['key'] ?? '');
    $stmt = $pdo->prepare('DELETE FROM content_items WHERE collection_name = ? AND item_key = ?');
    $stmt->execute([$collection, $key]);
    echo json_encode(['success' => true]);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
