import styles from './Toast.module.css';

interface ToastProps {
    message: string;
    isVisible: boolean;
}

export function Toast({ message, isVisible }: ToastProps) {
    return (
        <div
            className={`${styles.root} ${isVisible ? styles.active : ''}`}
            role="status"
            aria-live="polite"
        >
            {message}
        </div>
    );
}
