<?php
namespace App\Controllers;

use App\Models\Role;
use Dotenv\Dotenv;
use Exception;
require_once __DIR__ . "/../helpers/response.php";

class RoleController
{
    private Role $roleModel;

    public function __construct()
    {
        // Load environment variables
        $dotenv = Dotenv::createImmutable(__DIR__ . '/../');
        $dotenv->load();

        // Initialize the Role model
        $this->roleModel = new Role();
    }

    /**
     * Fetch all roles
     *
     * @return array
     */
    public function getRoles(): array
    {
        try {
            $roles = $this->roleModel->getAll();

            if (!empty($roles)) {
                return response(true, "Roles fetched successfully", $roles);
            } else {
                return response(false, "No roles found", []);
            }

        } catch (Exception $e) {
            return response(false, "Failed to fetch roles: " . $e->getMessage());
        }
    }
}
