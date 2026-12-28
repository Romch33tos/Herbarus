import { Button } from '../../ui';
import { CONTACTS } from '../../../constants';
import styles from './Footer.module.css';

interface FooterProps {
    onNewPrediction: () => void;
}

export function Footer({ onNewPrediction }: FooterProps) {
    return (
        <footer className={styles.root}>
            <div className="container">
                <div className={styles.cols}>
                    <div>
                        <a href="#" className={styles.brand}>
                            Herbarus
                        </a>
                        <p className={styles.copyText}>
                            Чай с травами и травяные напитки с заботой в каждой детали. Натуральные
                            купажи и согревающие послания для ваших особенных пауз.
                        </p>
                        <Button
                            as="a"
                            href="#ritual"
                            variant="outline"
                            size="sm"
                            className={styles.footerBtn}
                            onClick={(e) => {
                                e.preventDefault();
                                onNewPrediction();
                            }}
                        >
                            Вернуться за новым предсказанием
                        </Button>
                    </div>

                    <div>
                        <h4 className={styles.colTitle}>Горячая линия</h4>
                        <a href={CONTACTS.phoneHref} className={styles.tel}>
                            {CONTACTS.phone}
                        </a>
                        <p className={styles.meta}>
                            {CONTACTS.schedule}
                            <br />
                            Электронная почта: {CONTACTS.email}
                        </p>
                    </div>

                    <div>
                        <h4 className={styles.colTitle}>Мы ВКонтакте</h4>
                        <p className={styles.meta}>
                            Официальное сообщество бренда Herbarus Tea — анонсы новинок, каталог
                            вкусов и тёплые истории о травах.
                        </p>
                        <div className={styles.socials}>
                            <a
                                href={CONTACTS.vkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialPill}
                            >
                                Сообщество ВКонтакте
                            </a>
                            <a
                                href={CONTACTS.siteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialPill}
                            >
                                Официальный сайт
                            </a>
                        </div>
                    </div>
                </div>

                <div className={styles.legal}>
                    <span>{CONTACTS.copyright}</span>
                    <span>{CONTACTS.tagline}</span>
                </div>
            </div>
        </footer>
    );
}
