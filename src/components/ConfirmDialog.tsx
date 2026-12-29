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
            <h2 id="confirm-title">¿Empezar de nuevo?</h2>
            <p>Se borran la situación, las cartas y todo lo escrito en esta sesión. No se puede deshacer.</p>
            <div className="dialog-actions">
                <button type="button" className="btn btn-ink" onClick={onCancel} autoFocus>Seguir en la sesión</button>
                <button type="button" className="btn btn-danger" onClick={onConfirm}>Borrar y empezar</button>
            </div>
        </dialog>
    );
};

export default ConfirmDialog;
