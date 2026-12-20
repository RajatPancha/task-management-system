const Notification = ({ message, type = 'error', onClose }) => {
    if (!message) return null;

    return (
        <div className={`notification ${type}`}>
            <span>{message}</span>

            <button onClick={onClose} aria-label="Close notification">
                ×
            </button>
        </div>
    );
};

export default Notification;