import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchEmployees,
  addEmployee,
  setSearch,
  setCurrentPage,
} from "../context/employeeSlice";
import Table from "../components/common/Table";
import Pagination from "../components/common/Pagination";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import Layout from "../layout/Layout";
import FilterSearch from "../components/common/FilterSearch";

const Employees = () => {
  const dispatch = useDispatch();
  const { list, total, loading, error, currentPage, perPage, search } =
    useSelector((state) => state.employee);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "" });

  // Fetch employees whenever page or search changes
  useEffect(() => {
    dispatch(fetchEmployees({ page: currentPage, perPage, search }));
  }, [dispatch, currentPage, perPage, search]);

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Role", accessor: "role" },
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(addEmployee(form));
    setForm({ name: "", email: "", role: "" });
    setShowModal(false);
    dispatch(fetchEmployees({ page: currentPage, perPage, search }));
  };

  const handleSearchChange = (val) => {
    dispatch(setSearch(val));
    dispatch(setCurrentPage(1)); // reset page on search
  };

  const handlePageChange = (page) => {
    dispatch(setCurrentPage(page));
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Employees</h2>
        <Button onClick={() => setShowModal(true)}>+ Add Employee</Button>
      </div>

      <div className="mb-3 d-flex justify-content-end">
        <FilterSearch value={search} onChange={handleSearchChange} />
      </div>

      {loading ? (
        <div className="text-center mt-5">Loading...</div>
      ) : error ? (
        <div className="alert alert-danger mt-5">{error}</div>
      ) : (
        <>
          <Table columns={columns} data={list} />
          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(total / perPage)}
            onPageChange={handlePageChange}
          />
        </>
      )}

      <Modal
        title="Add Employee"
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      >
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter name"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Role</label>
            <input
              type="text"
              name="role"
              className="form-control"
              value={form.role}
              onChange={handleChange}
              placeholder="Enter role"
              required
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </form>
      </Modal>
    </Layout>
  );
};

export default Employees;
