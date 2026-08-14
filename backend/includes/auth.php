<?php
session_start();

function requireAdmin() {
    if (empty($_SESSION['admin_id'])) {
        http_response_code(401);
        die(json_encode(['error' => 'Not authenticated']));
    }
}