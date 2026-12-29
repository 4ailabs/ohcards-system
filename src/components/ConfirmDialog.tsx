import React, { useEffect, useRef } from 'react';

interface ConfirmDialogProps {
    open: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ open, onCancel, onConfirm }) => {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog ref={ref} className="dialog" onClose={onCancel} aria-labelledby="confirm-title">
            <h2 id="confirm-title">¿Iniciar una nueva sesión?</h2>
            <p>Se eliminarán la situación, las cartas y todo lo registrado en esta sesión. Esta acción no se puede deshacer.</p>
            <div className="dialog-actions">
                <button type="button" className="btn btn-ink" onClick={onCancel} autoFocus>Continuar en la sesión</button>
                <button type="button" className="btn btn-danger" onClick={onConfirm}>Eliminar e iniciar</button>
            </div>
        </dialog>
    );
};

export default ConfirmDialog;
