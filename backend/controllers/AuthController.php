<?php
namespace App\Controllers;

use App\Models\User;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class AuthController
{
    private User $userModel;
    private string $secret_key;

    public function __construct()
    {
        $this->secret_key = $_ENV['JWT_SECRET'] ?? 'default_fallback_key';
        $this->userModel = new User();
    }

    public function login(array $data): array
    {
        try {
            if (empty($data['email']) || empty($data['password'])) {
                throw new Exception("Email and password are required.");
            }

            $email = trim($data['email']);
            $password = $data['password'];

            $user = $this->userModel->getByEmail($email) ?? $this->userModel->getByNumber($email);

            if (!$user) {
                throw new Exception("User not found.");
            }

            if (!password_verify($password, $user['password'])) {
                throw new Exception("Invalid password.");
            }

            unset($user['password']);

            $payload = [
                "iss" => "http://localhost",
                "aud" => "http://localhost",
                "iat" => time(),
                "exp" => time() + 86400,
                "data" => [
                    "id" => $user['id'],
                    "name" => $user['name'],
                    "email" => $user['email'],
                    "mobile" => $user['mobile']
                ]
            ];

            $jwt = JWT::encode($payload, $this->secret_key, 'HS256');

            return [
                "success" => true,
                "message" => "Login successful",
                "user" => $user,
                "token" => $jwt
            ];

        } catch (Exception $e) {
            return [
                "success" => false,
                "message" => $e->getMessage()
            ];
        }
    }

    public function signup(array $data): array
    {
        try {
            if (empty($data['name']) || empty($data['email']) || empty($data['password']) || empty($data['mobile_number'])) {
                throw new Exception("All fields are required.");
            }
            $name = trim($data['name']);
            $email = trim($data['email']);
            $password = $data['password'];
            $mobile = trim($data['mobile_number']);

            if ($this->userModel->getByEmail($email)) {
                throw new Exception("Email already exists.");
            }

            if (!$this->userModel->create($name, $email, $password, $mobile)) {
                throw new Exception("Failed to create user.");
            }

            $user = $this->userModel->getByEmail($email);

            unset($user['password']);
            $payload = [
                "iss" => "http://localhost",
                "aud" => "http://localhost",
                "iat" => time(),
                "exp" => time() + 86400,
                "data" => [
                    "id" => $user['id'],
                    "name" => $user['name'],
                    "email" => $user['email'],
                    "mobile" => $user['mobile']
                ]
            ];

            $jwt = JWT::encode($payload, $this->secret_key, 'HS256');
            return [
                "success" => true,
                "message" => "Signup successful",
                "user" => $user,
                "token" => $jwt,
            ];

        } catch (Exception $e) {
            return [
                "success" => false,
                "message" => $e->getMessage()
            ];
        }
    }
}
