import { useState, useCallback, useMemo } from 'react';
import { Modal } from "bootstrap";
import CreateEmployeeForm from './components/modals/CreateEmployeeModal';
import EditEmployeeForm from './components/modals/EditEmployeeModal';
import DeleteEmployeeModal from './components/modals/DeleteEmployeeModal';
import employeesData from "../src/db/employees.json";
import { cleanString } from './utils/common';
import { toast } from 'react-toastify';

export interface Employee {
    id: number;
    name: string;
    dob: string;
    gender: boolean;
    email: string;
    address: string;
}

function App() {
    const [employees, setEmployees] = useState<Employee[]>(employeesData);
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [sortField, setSortField] = useState<"name" | "address" | "">("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    // ---------------- Create ----------------
    const handleCreate = useCallback((data: Omit<Employee, "id">) => {
        const cleanedData: Omit<Employee, "id"> = {
            ...data,
            name: cleanString(data.name),
            dob: data.dob,
            email: data.email.trim(),
            address: cleanString(data.address),
        };

        if (employees.some(emp => emp.email === cleanedData.email)) {
            toast.error("Email already exists!");
            return false;
        }

        const newEmp: Employee = { ...cleanedData, id: Date.now() };
        setEmployees(prev => [...prev, newEmp]);
        toast.success("Employee created successfully!");
        return true;
    }, [employees]);


    const openCreateModal = () => {
        const modalEl = document.getElementById("createEmployeeModal");
        if (modalEl) {
            let modal = Modal.getInstance(modalEl);
            if (!modal) modal = new Modal(modalEl);
            modal.show();
        }
    };

    // ---------------- Edit ----------------
    const handleEdit = useCallback((emp: Employee) => {
        setEditingEmployee(emp);
        const modalEl = document.getElementById("editEmployeeModal");
        if (modalEl) {
            let modal = Modal.getInstance(modalEl);
            if (!modal) modal = new Modal(modalEl);
            modal.show();
        }
    }, []);

    const handleUpdate = useCallback(
        (data: Omit<Employee, "id">) => {
            if (!editingEmployee) return false;

            const cleanedData: Omit<Employee, "id"> = {
                ...data,
                name: cleanString(data.name),
                dob: data.dob,
                email: data.email.trim(),
                address: cleanString(data.address),
            };

            const isDuplicateEmail = employees.some(
                (emp) => emp.id !== editingEmployee.id && emp.email === cleanedData.email
            );

            if (isDuplicateEmail) {
                toast.error("Email already exists !");
                return false;
            }

            setEmployees((prev) =>
                prev.map((e) => (e.id === editingEmployee.id ? { ...e, ...cleanedData } : e))
            );

            toast.success("Employee updated successfully!");
            return true;
        },
        [employees, editingEmployee]
    );


    // ---------------- Delete ---------------
    const handleConfirmDelete = useCallback((id: number) => {
        setEmployees(prev => prev.filter(e => e.id !== id));
        setDeleteId(null);
    }, []);

    // ---------------- Sort ----------------
    const handleSort = (field: "name" | "address") => {
        if (sortField === field) {
            setSortOrder(prev => prev === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortOrder("asc");
        }
    };

    // Sorted employees memoized
    const sortedEmployees = useMemo(() => {
        if (employees.length === 0) return [];

        // Default sort by ID descending if no sortField
        if (!sortField) {
            return [...employees].sort((a, b) => b.id - a.id);
        }

        return [...employees].sort((a, b) => {
            const compare = a[sortField].localeCompare(b[sortField]);
            return sortOrder === "asc" ? compare : -compare;
        });
    }, [employees, sortField, sortOrder]);


    return (
        <div className="container py-4">
            <h2 className="text-center mb-4">Employee Management</h2>

            <div className="d-flex justify-content-between mb-3">
                <button className="btn btn-primary" onClick={openCreateModal}>Add Employee</button>
            </div>

            <table className="table table-bordered table-hover align-middle">
                <thead className="table-light">
                    <tr>
                        <th>ID</th>
                        <th className='sortable-header' onClick={() => handleSort("name")}>
                            Name {sortField === "name" ? (sortOrder === "asc" ? "(a-z)" : "(z-a)") : ""}
                        </th>
                        <th>Date of Birth</th>
                        <th>Gender</th>
                        <th>Email</th>
                        <th className='sortable-header' onClick={() => handleSort("address")}>
                            Address {sortField === "address" ? (sortOrder === "asc" ? "(a-z)" : "(z-a)") : ""}
                        </th>
                        <th style={{ width: "140px" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedEmployees.length === 0 ? (
                        <tr>
                            <td colSpan={7} className="text-center text-muted">
                                No employees found.
                            </td>
                        </tr>
                    ) : (
                        sortedEmployees.map(emp => (
                            <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.name}</td>
                                <td>{new Date(emp.dob).toLocaleDateString("vi-VN")}</td>
                                <td>{emp.gender ? "Male" : "Female"}</td>
                                <td>{emp.email}</td>
                                <td>{emp.address}</td>
                                <td>
                                    <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(emp)}>Edit</button>
                                    <button className="btn btn-sm btn-danger" onClick={() => setDeleteId(emp.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {/* Modals */}
            <CreateEmployeeForm onCreate={handleCreate} />
            {editingEmployee && <EditEmployeeForm employee={editingEmployee} onUpdate={handleUpdate} />}
            <DeleteEmployeeModal employeeId={deleteId} onConfirm={handleConfirmDelete} />
        </div>
    );
}

export default App;
