<?php
namespace App\Controllers;

require_once __DIR__ . '/../vendor/autoload.php';
use App\Models\Employee;
use Dotenv\Dotenv;
require_once __DIR__ . "/../helpers/response.php";

class EmployeeController
{
    private $employeeModel;

    public function __construct()
    {
        $dotenv = Dotenv::createImmutable(__DIR__ . '/../');
        $dotenv->safeLoad();
        $this->employeeModel = new Employee();
    }

    public function getAll($page = 1, $perPage = 10, $search = '', $sortBy = '', $sortOrder = '', $role = '')
    {
        try {
            $offset = ($page - 1) * $perPage;
            $result = $this->employeeModel->getAll($perPage, $offset, $search, $sortBy, $sortOrder, $role);

            return response(true, "Employees fetched successfully", [
                "employees" => $result['data'],
                "total" => $result['total']
            ]);

        } catch (\Exception $e) {
            return response(false, "Failed to fetch employees: " . $e->getMessage());
        }
    }

    public function createEmployee($data)
    {
        try {
            if (!$data || !isset($data['name'], $data['email'], $data['role'])) {
                throw new \Exception("Missing required fields: name, email, or role");
            }

            $created = $this->employeeModel->create($data);

            if ($created) {
                return response(true, "Employee created successfully", $created);
            }

            throw new \Exception("Failed to create employee");

        } catch (\Exception $e) {
            return response(false, $e->getMessage());
        }
    }

    public function updateEmployee($data)
    {
        try {
            if (!$data || !isset($data['id'], $data['name'], $data['email'], $data['role'])) {
                throw new \Exception("Missing required fields: id, name, email, or role");
            }

            $updated = $this->employeeModel->update($data);

            if ($updated) {
                return response(true, "Employee updated successfully", $updated);
            }

            throw new \Exception("Failed to update employee");

        } catch (\Exception $e) {
            return response(false, $e->getMessage());
        }
    }

    public function deleteEmployee($id)
    {
        try {
            if (!$id) {
                throw new \Exception("Missing employee ID");
            }

            $deleted = $this->employeeModel->delete($id);

            if ($deleted) {
                return response(true, "Employee deleted successfully");
            }

            throw new \Exception("Failed to delete employee");

        } catch (\Exception $e) {
            return response(false, $e->getMessage());
        }
    }
}
