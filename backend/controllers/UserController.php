<?php
require_once __DIR__ . "/../models/User.php";
require_once __DIR__ . "/../helpers/response.php";

class UserController {
    private $userModel;

    public function __construct() {
        $this->userModel = new User();
    }

    // Get profile
    public function profile($userId) {
        $user = $this->userModel->getById($userId);
        if ($user) {
            return response(true, "User profile fetched", $user);
        } else {
            return response(false, "User not found");
        }
    }

    // Update profile
    public function updateProfile($userId, $data) {
        if (!isset($data['name'], $data['email'], $data['mobile'])) {
            return response(false, "All fields are required");
        }

        $updated = $this->userModel->update($userId, $data['name'], $data['email'], $data['mobile']);
        if ($updated) {
            $user = $this->userModel->getById($userId);
            return response(true, "Profile updated", $user);
        } else {
            return response(false, "Failed to update profile");
        }
    }
}
