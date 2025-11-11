import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Modal } from "bootstrap";
import { employeeSchema } from "../../validators/employee.validator";
import { Employee } from "../../App";

interface EditEmployeeModalProps {
    employee: Employee;
    onUpdate: (data: Omit<Employee, "id">) => boolean;
}

const EditEmployeeModal: React.FC<EditEmployeeModalProps> = ({ employee, onUpdate }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const { register, handleSubmit, reset, formState: { errors } } = useForm<Omit<Employee, "id">>({
        resolver: yupResolver(employeeSchema)
    });

    useEffect(() => {
        reset(employee); // populate form
        if (!modalRef.current) return;

        // Show modal when employee changes
        let modal = Modal.getInstance(modalRef.current);
        if (!modal) modal = new Modal(modalRef.current);
        modal.show();
    }, [employee, reset]);

    const onSubmit = (data: Omit<Employee, "id">) => {
        const result = onUpdate(data); // returns boolean
        if (result) {
            const modalEl = document.getElementById("editEmployeeModal");
            if (modalEl) Modal.getInstance(modalEl)?.hide();
        }
    };


    return (
        <div className="modal fade" id="editEmployeeModal" ref={modalRef} tabIndex={-1}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                        <div className="modal-header">
                            <h5 className="modal-title">Edit Employee</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <div className="mb-3">
                                <label className="form-label">Name</label>
                                <input {...register("name")} className="form-control" />
                                {errors.name && <small className="text-danger">{errors.name.message}</small>}
                            </div>
                            <div className="mb-3">
                                <label className="form-label">DOB</label>
                                <input type="date" {...register("dob")} className="form-control" />
                                {errors.dob && <small className="text-danger">{errors.dob.message}</small>}
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Gender</label>
                                <select {...register("gender", { setValueAs: v => v === "true" })} className="form-select">
                                    <option value="">Select gender</option>
                                    <option value="true">Male</option>
                                    <option value="false">Female</option>
                                </select>
                                {errors.gender && <small className="text-danger">{errors.gender.message}</small>}
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input {...register("email")} className="form-control" />
                                {errors.email && <small className="text-danger">{errors.email.message}</small>}
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Address</label>
                                <input {...register("address")} className="form-control" />
                                {errors.address && <small className="text-danger">{errors.address.message}</small>}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="submit" className="btn btn-success">Update</button>
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditEmployeeModal;
