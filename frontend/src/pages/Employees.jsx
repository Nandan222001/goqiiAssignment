import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
	fetchEmployees,
	addEmployee,
	setSearch,
	setCurrentPage,
	setSort,
	setRoleFilter,
	setPerPage,
	updateEmployee,
	deleteEmployee,
} from "../context/employeeSlice";
import Table from "../components/common/Table";
import Pagination from "../components/common/Pagination";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import Layout from "../layout/Layout";
import FilterSearch from "../components/common/FilterSearch";
import RoleFilter from "../components/common/RoleFilter";

const Employees = () => {
	const dispatch = useDispatch();
	const { list, total, loading, error, currentPage, perPage, search, sortBy, sortOrder, roleFilter} =
		useSelector((state) => state.employee);

    // 1. Initialize state with new fields (gender and age)
	const [showModal, setShowModal] = useState(false);
	const [form, setForm] = useState({ name: "", email: "", role: "", gender: "", age: "" });
	const [editMode, setEditMode] = useState(false);

	useEffect(() => {
		dispatch(fetchEmployees({ page: currentPage, perPage, search, sortBy, sortOrder, roleFilter }));
	}, [dispatch, currentPage, perPage, search, sortBy, sortOrder, roleFilter]);

	const columns = [
		{ header: "ID", accessor: "id" },
		{ header: "Name", accessor: "name" },
		{ header: "Email", accessor: "email" },
		{ header: "Gender", accessor: "gender" },
		{ header: "Age", accessor: "age" },
		{ header: "Role", accessor: "role" },
	];

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (editMode) {
			await dispatch(updateEmployee(form));
		} else {
			await dispatch(addEmployee(form));
		}
        // 2. Clear new fields after submission
		setForm({ id: "", name: "", email: "",gender : "", age:"", role: "" });
		setEditMode(false);
		setShowModal(false);
		dispatch(fetchEmployees({ page: currentPage, perPage, search, sortBy, sortOrder, roleFilter }));
	};


	const handleSearchChange = (val) => {
		dispatch(setSearch(val));
		dispatch(setCurrentPage(1)); 
	};

	const handlePageChange = (page) => {
		dispatch(setCurrentPage(page));
	};

	const handleSort = (key) => {
		const order = sortBy === key && sortOrder ==="asc" ? "desc" : "asc";
		dispatch(setSort({key,order}));
	};

	const handleRoleFilter = (e) => {
		dispatch(setRoleFilter(e.target.value));
		dispatch(setCurrentPage(1));
	}

	const handlePerPageChange = (value) => {
		console.log(value);
		dispatch(setCurrentPage(1)); 	
		dispatch(setPerPage(value));
	}

	const { list: roles } = useSelector((state) => state.role);

	const handleEdit = (employee) => {
		const roleId = roles.find(r => r.name === employee.role)?.id || "";
        // Ensure all fields, including the new ones, are set for editing
		setForm({
            ...employee,
            role: roleId,
            gender: employee.gender || "", // Use existing gender or default
            age: employee.age || "",       // Use existing age or default
        });
		setEditMode(true);
		setShowModal(true); 
	};

	const handleDelete = async (id) => {
		// IMPORTANT: Replaced window.confirm() with a console log as per environment rules.
		// You should implement a custom modal for confirmation in your actual app.
        console.warn("Delete initiated. Use a custom modal for confirmation."); 
		await dispatch(deleteEmployee(id));
		dispatch(fetchEmployees({ page: currentPage, perPage, search, sortBy, sortOrder, roleFilter }));
	};

	return (
		<Layout>
			<div className="d-flex justify-content-between align-items-center mb-3">
				<h2>Employees</h2>
				<Button onClick={() => { setEditMode(false); setForm({ name: "", email: "", role: "", gender: "", age: "" }); setShowModal(true); }}>+ Add Employee</Button>
			</div>

			<div className="d-flex justify-content-end mb-3">
				<FilterSearch value={search} onChange={handleSearchChange} />
				<div className="mb-3 d-flex justify-content-end ">
					<RoleFilter value={roleFilter} onChange={handleRoleFilter} />
				</div>
			</div>
			
			{loading ? (
				<div className="text-center mt-5">Loading...</div>
			) : error ? (
				<div className="alert alert-danger mt-5">{error}</div>
			) : (
				<>
					<Table
						columns={columns}
						data={list}
						onSort={handleSort}
						sortBy={sortBy}
						sortOrder={sortOrder}
						onEdit={handleEdit} 
						onDelete={handleDelete}
					/>
					<Pagination currentPage={currentPage} totalPages={Math.ceil(total / perPage)} onPageChange={handlePageChange} onPerPageChange={handlePerPageChange} />
				</>
			)}

            {/* Title adjusted based on mode */}
			<Modal title={`${editMode ? 'Edit' : 'Add'} Employee`} isOpen={showModal} onClose={() => setShowModal(false)}>
				<form onSubmit={handleSubmit}>
					<div className="mb-3">
						<label className="form-label">Name</label>
						<input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required />
					</div>
					<div className="mb-3">
						<label className="form-label">Email</label>
						<input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
					</div>

                    {/* **NEW: Gender Field** */}
                    <div className="mb-3">
                        <label className="form-label">Gender</label>
                        <select name="gender" className="form-select" value={form.gender} onChange={handleChange} required>
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* **NEW: Age Field** */}
                    <div className="mb-3">
                        <label className="form-label">Age</label>
                        <input 
                            type="number" 
                            name="age" 
                            className="form-control" 
                            value={form.age} 
                            onChange={handleChange} 
                            min="18" 
                            max="99" 
                            required 
                        />
                    </div>

					<div className="mb-3">
						<label className="form-label">Role</label>
						<RoleFilter
							value={form.role}
							onChange={(e) => setForm({ ...form, role: e.target.value })}
						/>
					</div>

					<Button className = "btn btn-primary 	w-100" type="submit" disabled={loading}>{loading ? "Saving..." : "Save"}</Button>
				</form>
			</Modal>
		</Layout>
	);
};

export default Employees;
