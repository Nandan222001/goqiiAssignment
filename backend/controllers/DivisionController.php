<?php
namespace App\Controllers;

use App\Models\Division;
use Exception;
use Dotenv\Dotenv;
require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../helpers/response.php';

class DivisionController
{
    private $divisionModel;

    public function __construct()
    {
        $dotenv = Dotenv::createImmutable(__DIR__ . '/../');
        $dotenv->load();
        $this->divisionModel = new Division();
    }

    public function getDivisionName()
    {
        try {
            $divisions = $this->divisionModel->getDivisionName();

            if (!empty($divisions)) {
                return response(true, "Divisions fetched successfully", $divisions);
            } else {
                return response(false, "No divisions found", []);
            }

        } catch (Exception $e) {
            return response(false, "Failed to fetch divisions: " . $e->getMessage());
        }
    }
}