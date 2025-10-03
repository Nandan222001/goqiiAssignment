<?php
require_once __DIR__ . "/../models/Role.php";
require_once __DIR__ . "/../helpers/response.php";

class RoleController {
    private $roleModel;

    public function __construct() {
        $this->roleModel = new Role();
    }

    public function getRoles() {
        $roles = $this->roleModel->getAll();

        if (!empty($roles)) {
            return response(true, "Roles fetched successfully", $roles);
        } else {
            return response(false, "No roles found", []);
        }
    }
}
?>
