import { Button } from '../../ui';
import { useRevealOnScroll } from '../../../hooks';
import styles from './Hero.module.css';

export function Hero() {
    const textRef = useRevealOnScroll<HTMLDivElement>();
    const visualRef = useRevealOnScroll<HTMLDivElement>();

    return (
        <section className={styles.root}>
            <div className={`container ${styles.layout}`}>
                <div ref={textRef} className="fade-up">
                    <h1 className={styles.heading}>
                        Даже небольшая <em>чайная пауза</em> может стать особенной
                    </h1>
                    <p className={styles.lead}>
                        Авторские купажи из 100% натуральных трав, ягод и чайного листа без
                        красителей и ароматизаторов. Согревающее послание — на каждом ярлычке.
                    </p>
                    <div className={styles.ctaGroup}>
                        <Button as="a" href="#catalog" variant="primary">
                            Выбрать свой вкус
                        </Button>
                        <Button as="a" href="#ritual" variant="outline">
                            Получить предсказание на ярлычке
                        </Button>
                    </div>
                </div>

                <div ref={visualRef} className={`${styles.visualCard} fade-up`} aria-hidden="true">
                    <img
                        className={styles.heroImage}
                        src={`${import.meta.env.BASE_URL}hero/hero-illustration.webp`}
                        alt=""
                        loading="eager"
                    />
                </div>
            </div>
        </section>
    );
}
