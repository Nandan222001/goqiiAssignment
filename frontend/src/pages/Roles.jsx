import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Layout from "../layout/Layout";
import Table from "../components/common/Table";
import Pagination from "../components/common/Pagination";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import FilterSearch from "../components/common/FilterSearch";

import {
  fetchRoles,
  setSearch,
  setCurrentPage,
  setPerPage,
  setSortBy,
  setSortOrder,
} from "../context/roleSlice";

export const Roles = () => {
  const dispatch = useDispatch();

  const {
    list,
    search,
    currentPage,
    perPage,
    total,
    sortBy,
    sortOrder,
  } = useSelector((state) => state.role);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchRoles({ page: currentPage, perPage, search, sortBy, sortOrder }));
  }, [dispatch, currentPage, perPage, search, sortBy, sortOrder]);

  const handleSearchChange = (val) => {
    dispatch(setSearch(val));
    dispatch(setCurrentPage(1));
  };

  const handlePageChange = (page) => {
    dispatch(setCurrentPage(page));
  };

  const handlePerPageChange = (val) => {
    dispatch(setPerPage(val));
  };

  const handleSort = (field) => {
    dispatch(setSortBy(field));
    dispatch(setSortOrder(sortOrder === "asc" ? "desc" : "asc"));
  };

  const handleEdit = (role) => {
    console.log("Edit:", role);
    setShowModal(true);
  };

  const handleDelete = (role) => {
    console.log("Delete:", role);
  };

  // ✅ Table columns
  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Description", accessor: "description" },
  ];

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <FilterSearch value={search} onChange={handleSearchChange} />
        <Button onClick={() => setShowModal(true)}>Add Role</Button>
      </div>

      <Table
        columns={columns}
        data={list}
        onSort={handleSort}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(total / perPage)}
        onPageChange={handlePageChange}
        onPerPageChange={handlePerPageChange}
      />

      {showModal && (
        <Modal title="Add / Edit Role" onClose={() => setShowModal(false)}>
          {/* Add Role Form Here */}
          <p>Role form goes here...</p>
        </Modal>
      )}
    </Layout>
  );
};