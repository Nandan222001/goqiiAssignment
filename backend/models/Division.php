<?php
namespace App\Models;

use PDO;
use Exception;
use App\Config\Database;

class Division
{
    private $conn;
    private $table = "goqii_user_ready_data"; 
    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    /**
     * Fetch all division names
     */
    public function getDivisionName()
    {
        try {
            $query = "SELECT DISTINCT areaName, areaId FROM {$this->table} 
                      WHERE areaName IS NOT NULL 
                      ORDER BY areaName ASC";
            $stmt = $this->conn->prepare($query);
            $stmt->execute();

            $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

            if (!$data) {
                return [];
            }

            return $data;
        } catch (Exception $e) {
            throw new Exception("Error fetching divisions: " . $e->getMessage());
        }
    }
}
