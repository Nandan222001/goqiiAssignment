<?php
require_once __DIR__ . "/../models/User.php";
require_once __DIR__ . "/../vendor/autoload.php";
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class AuthController {

    private $userModel;

    public function __construct() {
        $this->userModel = new User();
    }

    public function login($data) {
        if (!isset($data['email']) || !isset($data['password'])) {
            return ["success" => false, "message" => "Email and password are required."];
        }

        $email = $data['email'];
        $password = $data['password'];

        $user = $this->userModel->getByEmail($email);
        if (!$user) {
            $user = $this->userModel->getByNumber($email);
            if(!$user) {
                return ["success" => false, "message" => "User not found."];
            }
        }

        if (password_verify($password, $user['password'])) {

            unset($user['password']);

            $payload = [
                "iss" => "http://localhost",           
                "aud" => "http://localhost",           
                "iat" => time(),                       
                "exp" => time() + (60*60*24),          
                "data" => [
                    "id" => $user['id'],
                    "name" => $user['name'],
                    "email" => $user['email'],
                    "mobile" => $user['mobile']
                ]
            ];

            $secret_key = "NandanSingh";
            $jwt = JWT::encode($payload, $secret_key, 'HS256');

            return [
                "success" => true,
                "message" => "Login successful",
                "user" => $user,
                "token" => $jwt
            ];
        } else {
            return ["success" => false, "message" => "Invalid password."];
        }
    }

    public function signup($data) {

        if (!isset($data['name'], $data['email'], $data['password'], $data['mobile_number'])) {
            return ["success" => false, "message" => "All fields are required."];
        }

        $name = $data['name'];
        $email = $data['email'];
        $password = $data['password'];
        $mobile = $data['mobile_number'];

        if ($this->userModel->getByEmail($email)) {
            return ["success" => false, "message" => "Email already exists."];
        }

        if ($this->userModel->create($name, $email, $password, $mobile)) {
            $user = $this->userModel->getByEmail($email);
            unset($user['password']);            

            return ["success" => true, "message" => "Signup successful.", "user" => $user];
        } else {
            return ["success" => false, "message" => "Failed to create user."];
        }
    }

}
