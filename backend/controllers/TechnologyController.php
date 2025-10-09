<?php
namespace App\Controllers;

use App\Models\Technology; // Assuming this model handles database operations for technologies
use Dotenv\Dotenv;
use Exception;
require_once __DIR__ . "/../helpers/response.php";

class TechnologyController
{
    private Technology $technologyModel;
    private int $userId;

    /**
     * Constructor initializes environment variables and the Technology model.
     * The $userId is passed from the route for scope management (e.g., fetching only user's data).
     * * @param int $userId The authenticated user ID.
     */
    public function __construct(int $userId)
    {
        // Load environment variables
        $dotenv = Dotenv::createImmutable(__DIR__ . '/../');
        $dotenv->load();

        // Initialize the Technology model, passing the userId for data ownership checks
        $this->technologyModel = new Technology($userId);
        $this->userId = $userId;
    }

    /**
     * Fetch technologies with filtering, sorting, and pagination.
     *
     * @param int $page Current page number.
     * @param int $perPage Items per page.
     * @param string $search Search query for name/description.
     * @param string $sortBy Column to sort by.
     * @param string $sortOrder Sort direction ('asc' or 'desc').
     * @param string $statusFilter Filter by technology status.
     * @return array Structured API response array.
     */
    public function getTechnologies(
        int $page, 
        int $perPage, 
        string $search, 
        string $sortBy, 
        string $sortOrder, 
        string $statusFilter
    ): array {
        try {
            // Call model to fetch paginated, filtered, and sorted data
            $result = $this->technologyModel->getPaginated(
                $page, $perPage, $search, $sortBy, $sortOrder, $statusFilter
            );

            if (!empty($result['technologies'])) {
                return response(true, "Technologies fetched successfully", [
                    'technologies' => $result['technologies'],
                    'total' => $result['total']
                ]);
            } else {
                return response(true, "No technologies found", [
                    'technologies' => [],
                    'total' => 0
                ]);
            }

        } catch (Exception $e) {
            return response(false, "Failed to fetch technologies: " . $e->getMessage());
        }
    }

    /**
     * Create a new technology record.
     *
     * @param array $data Technology data (name, description, status).
     * @return array Structured API response array.
     */
    public function createTechnology(array $data): array
    {
        try {
            if (empty($data['name']) || empty($data['status'])) {
                throw new Exception("Name and Status are required.");
            }
            
            $newTech = $this->technologyModel->create($data);

            return response(true, "Technology created successfully", $newTech);
        } catch (Exception $e) {
            return response(false, "Failed to create technology: " . $e->getMessage());
        }
    }

    /**
     * Update an existing technology record.
     *
     * @param array $data Technology data (id, name, description, status).
     * @return array Structured API response array.
     */
    public function updateTechnology(array $data): array
    {
        try {
            // Basic validation
            if (empty($data['id']) || empty($data['name']) || empty($data['status'])) {
                throw new Exception("ID, Name, and Status are required for update.");
            }
            
            // Call model to update the record
            $updatedTech = $this->technologyModel->update($data);

            return response(true, "Technology updated successfully", $updatedTech);
        } catch (Exception $e) {
            return response(false, "Failed to update technology: " . $e->getMessage());
        }
    }

    /**
     * Delete a technology record.
     *
     * @param int $id ID of the technology to delete.
     * @return array Structured API response array containing the ID of the deleted item.
     */
    public function deleteTechnology(int $id): array
    {
        try {
            // Call model to delete the record
            $deleted = $this->technologyModel->delete($id);

            if ($deleted) {
                // Return the ID of the deleted item as expected by the Redux slice
                return response(true, "Technology deleted successfully", ['id' => $id]);
            } else {
                throw new Exception("Technology not found or could not be deleted.");
            }
        } catch (Exception $e) {
            return response(false, "Failed to delete technology: " . $e->getMessage());
        }
    }
}
