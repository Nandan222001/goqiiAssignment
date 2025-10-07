<?php

use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Dotenv\Dotenv;

require_once __DIR__ . "/../vendor/autoload.php";

function requireAuth() {
    $dotenv = Dotenv::createImmutable(__DIR__ . "/../");
    $dotenv->safeLoad();

    $secret_key = $_ENV['JWT_SECRET'] ?? 'default_fallback_key';

    $headers = getallheaders();
    if (!isset($headers['Authorization'])) {
        http_response_code(401);
        echo json_encode([
            "success" => false,
            "message" => "Authorization header missing"
        ]);
        exit;
    }

    $token = str_replace("Bearer ", "", $headers['Authorization']);

    try {
        $decoded = JWT::decode($token, new Key($secret_key, 'HS256'));
        return (array)$decoded->data;
    } catch (\Firebase\JWT\ExpiredException $e) {
        http_response_code(401);
        echo json_encode(["success" => false, "message" => "Token expired"]);
        exit;
    } catch (\Exception $e) {
        http_response_code(401);
        echo json_encode(["success" => false, "message" => "Invalid token"]);
        exit;
    }
}
