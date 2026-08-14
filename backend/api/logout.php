<?php
require '../includes/cors.php';
require '../includes/auth.php';
header('Content-Type: application/json');
$_SESSION = [];
session_destroy();
echo json_encode(['success' => true]);
