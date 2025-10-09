import { useEffect, useState }from "react";
import { useSelector, useDispatch } from "react-redux";
import {
    fetchTechnologies,
    addTechnology,
    setSearch,
    setCurrentPage,
    setSort,
    setPerPage,
    updateTechnology,
    deleteTechnology,
} from "../context/technologySlice";
import Table from "../components/common/Table";
import Pagination from "../components/common/Pagination";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import Layout from "../layout/Layout";
import FilterSearch from "../components/common/FilterSearch";

const Technologies = () => {
    const dispatch = useDispatch();
    const { list, total, loading, error, currentPage, perPage, search, sortBy, sortOrder, filter } =
        useSelector((state) => state.technology);
    
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: "", description: "", status: "" });
    const [editMode, setEditMode] = useState(false);

    useEffect(() => {
        dispatch(fetchTechnologies({ page: currentPage, perPage, search, sortBy, sortOrder, filter }));
    }, [dispatch, currentPage, perPage, search, sortBy, sortOrder, filter]);

    const columns = [
        { header: "ID", accessor: "id" },
        { header: "Name", accessor: "name" },
        { header: "Description", accessor: "description" },
        { header: "Status", accessor: "status" },
    ];

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editMode) {
            await dispatch(updateTechnology(form));
        } else {
            await dispatch(addTechnology(form));
        }
        setForm({ id: "", name: "", description: "", status: "" });
        setEditMode(false);
        setShowModal(false);
        dispatch(fetchTechnologies({ page: currentPage, perPage, search, sortBy, sortOrder, filter }));
    };

    const handleSearchChange = (val) => {
        dispatch(setSearch(val));
        dispatch(setCurrentPage(1));
    };

    const handlePageChange = (page) => {
        dispatch(setCurrentPage(page));
    };

    const handleSort = (key) => {
        const order = sortBy === key && sortOrder === "asc" ? "desc" : "asc";
        dispatch(setSort({ key, order }));
    };

    const handlePerPageChange = (value) => {
        dispatch(setCurrentPage(1));
        dispatch(setPerPage(value));
    };

    const handleEdit = (technology) => {
        setForm(technology);
        setEditMode(true);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        console.warn("Delete initiated. Use a custom modal for confirmation.");
        await dispatch(deleteTechnology(id));
        dispatch(fetchTechnologies({ page: currentPage, perPage, search, sortBy, sortOrder, filter }));
    };

    return (
        <Layout>
            <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-0">Technologies</h2>

            <div className="d-flex align-items-center gap-2">
                <FilterSearch value={search} onChange={handleSearchChange} />
                <Button
                onClick={() => {
                    setEditMode(false);
                    setForm({ name: "", description: "", status: "" });
                    setShowModal(true);
                }}
                >
                + Add Technology
                </Button>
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
                        data={list ?? []} 
                        onSort={handleSort}
                        sortBy={sortBy}
                        sortOrder={sortOrder}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                    <Pagination currentPage={currentPage} totalPages={Math.ceil(total / perPage)} onPageChange={handlePageChange} onPerPageChange={handlePerPageChange} />
                </>
            )}

            <Modal title={`${editMode ? 'Edit' : 'Add'} Technology`} isOpen={showModal} onClose={() => setShowModal(false)}>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea name="description" className="form-control" value={form.description} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Status</label>
                        <select name="status" className="form-select" value={form.status} onChange={handleChange} required>
                            <option value="">Select Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Beta">Beta</option>
                        </select>
                    </div>

                    <Button className="btn btn-primary w-100" type="submit" disabled={loading}>{loading ? "Saving..." : "Save"}</Button>
                </form>
            </Modal>
        </Layout>
    );
};

export default Technologies;