import { useCallback, useEffect, useRef, useState } from 'react';

const TOAST_DURATION = 3400;

export function useToast() {
    const [message, setMessage] = useState<string>('');
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const timeoutRef = useRef<number | null>(null);

    const show = useCallback((msg: string) => {
        setMessage(msg);
        setIsVisible(true);
        if (timeoutRef.current !== null) {
            window.clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = window.setTimeout(() => {
            setIsVisible(false);
        }, TOAST_DURATION);
    }, []);

    useEffect(() => {
        return () => {
            if (timeoutRef.current !== null) {
                window.clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return { message, isVisible, show };
}
