import { useRevealOnScroll } from '../../../hooks';
import styles from './SectionIntro.module.css';

interface SectionIntroProps {
    label: string;
    heading: string;
    sub: string;
}

export function SectionIntro({ label, heading, sub }: SectionIntroProps) {
    const ref = useRevealOnScroll<HTMLDivElement>();

    return (
        <div ref={ref} className={`section-intro fade-up ${styles.root}`}>
            <span className="section-label">{label}</span>
            <h2 className="section-heading">{heading}</h2>
            <p className="section-sub">{sub}</p>
        </div>
    );
}
