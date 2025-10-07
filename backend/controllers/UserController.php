<?php
namespace App\Controllers;

use App\Models\User;
use Dotenv\Dotenv;
use Exception;

require_once __DIR__ . "/../helpers/response.php";

class UserController
{
    private User $userModel;

    public function __construct()
    {
        // Load environment variables
        $dotenv = Dotenv::createImmutable(__DIR__ . '/../');
        $dotenv->safeLoad();

        // Initialize User model
        require_once __DIR__ . '/../models/User.php';
        $this->userModel = new User();
    }

    /**
     * Get user profile by ID
     */
    public function profile(int $userId): array
    {
        try {
            if ($userId <= 0) {
                throw new Exception("User ID is required and must be positive");
            }

            $user = $this->userModel->getById($userId);

            if ($user) {
                return response(true, "User profile fetched successfully", $user);
            }

            return response(false, "User not found");

        } catch (Exception $e) {
            return response(false, "Failed to fetch user profile: " . $e->getMessage());
        }
    }

    /**
     * Update user profile
     */
    public function updateProfile(int $userId, array $data): array
    {
        try {
            if ($userId <= 0) {
                throw new Exception("User ID is required and must be positive");
            }

            $requiredFields = ['name', 'email', 'mobile'];
            foreach ($requiredFields as $field) {
                if (empty($data[$field])) {
                    throw new Exception("Field '$field' is required");
                }
            }

            $updated = $this->userModel->update(
                $userId,
                $data['name'],
                $data['email'],
                $data['mobile']
            );

            if ($updated) {
                $user = $this->userModel->getById($userId);
                return response(true, "Profile updated successfully", $user);
            }

            throw new Exception("Failed to update profile");

        } catch (Exception $e) {
            return response(false, "Error updating profile: " . $e->getMessage());
        }
    }
}
