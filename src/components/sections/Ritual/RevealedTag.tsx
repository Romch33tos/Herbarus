import { Button } from '../../ui';
import type { LabelQuote } from '../../../types';
import styles from './Ritual.module.css';

interface RevealedTagProps {
    quote: LabelQuote;
    isVisible: boolean;
    onNext: () => void;
    onGoToTea: () => void;
}

export function RevealedTag({ quote, isVisible, onNext, onGoToTea }: RevealedTagProps) {
    return (
        <div className={`${styles.revealedStage} ${isVisible ? styles.visible : ''}`}>
            <div className={styles.bookmarkTag}>
                <div className={styles.bookmarkThread} aria-hidden="true" />
                <div className={styles.bookmarkGrommet} aria-hidden="true" />
                <div className={styles.bookmarkHeader}>Herbarus</div>
                <blockquote className={styles.bookmarkMessage}>{quote.text}</blockquote>
                <div className={styles.bookmarkDivider} />
                <p className={styles.bookmarkPairing}>
                    К этому настроению особенно подойдёт: <strong>{quote.teaName}</strong>
                </p>
            </div>

            <div className={styles.ritualControls}>
                <Button variant="primary" onClick={onNext}>
                    Получить ещё одно послание
                </Button>
                <Button variant="outline" onClick={onGoToTea}>
                    Посмотреть этот купаж
                </Button>
            </div>
        </div>
    );
}
