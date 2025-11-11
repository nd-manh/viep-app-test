import React, { useEffect, useRef } from "react";
import { Modal } from "bootstrap";

interface DeleteEmployeeModalProps {
    employeeId: number | null;
    onConfirm: (id: number) => void;
}

const DeleteEmployeeModal: React.FC<DeleteEmployeeModalProps> = ({
    employeeId,
    onConfirm,
}) => {
    const modalRef = useRef<HTMLDivElement>(null);

    // Show modal khi employeeId thay đổi và khác null
    useEffect(() => {
        if (!modalRef.current || employeeId === null) return;
        let modal = Modal.getInstance(modalRef.current);
        if (!modal) modal = new Modal(modalRef.current);
        modal.show();
    }, [employeeId]);

    const handleDelete = () => {
        if (employeeId !== null) {
            onConfirm(employeeId);
        }
        Modal.getInstance(modalRef.current!)?.hide();
    };

    return (
        <div className="modal fade" ref={modalRef} tabIndex={-1}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title text-danger">Confirm Delete</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="modal-body">
                        Are you sure you want to delete this employee?
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-danger" onClick={handleDelete}>
                            Yes, Delete
                        </button>
                        <button className="btn btn-secondary" data-bs-dismiss="modal">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeleteEmployeeModal;
