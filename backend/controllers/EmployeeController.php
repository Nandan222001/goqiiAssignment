<?php
require_once __DIR__ . "/../models/Employee.php";
require_once __DIR__ . "/../helpers/response.php";

class EmployeeController {

    private $employeeModel;

    public function __construct() {
        $this->employeeModel = new Employee();
    }

    public function getAll($page = 1, $perPage = 10, $search = '',$sortBy='',$sortOrder='',$role='') {
        $offset = ($page - 1) * $perPage;

        $result = $this->employeeModel->getAll($perPage, $offset, $search,$sortBy,$sortOrder,$role);

        return [
            "success" => true,
            "message" => "Employees fetched successfully",
            "data" => $result['data'],   
            "total" => $result['total'] 
        ];
    }

    public function createEmployee($data) {
        if (!$data || !isset($data['name'], $data['email'], $data['role'])) {
            return [
                "success" => false,
                "message" => "Missing required fields"
            ];
        }

        $created = $this->employeeModel->create($data);

        if ($created) {
            return response(true,"Employee created successfully",$created);
        } else {
            return response(false,"Failed to create employee");
        }
    }

    public function updateEmployee($data) {
        if (!$data || !isset($data['name'], $data['email'], $data['role'])) {
            return [
                "success" => false,
                "message" => "Missing required fields"
            ];
        }

        $updated = $this->employeeModel->update($data);

        if ($updated) {
            return response(true,"Employee created successfully",$updated);
        } else {
            return response(false,"Failed to create employee");
        }
    }

    public function deleteEmployee($id) {
        if (!$id) {
            return [
                "success" => false,
                "message" => "Missing employee ID"
            ];
        }

        $deleted = $this->employeeModel->delete($id);

        if ($deleted) {
            return response(true, "Employee deleted successfully");
        } else {
            return response(false, "Failed to delete employee");
        }
    }

}
