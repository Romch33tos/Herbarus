import { Button } from '../../ui';
import { CONTACTS } from '../../../constants';
import { NAV_LINKS } from '../../../data';
import type { Theme } from '../../../hooks';
import styles from './Header.module.css';

interface HeaderProps {
    isDark: boolean;
    onToggleTheme: () => void;
}

export function Header({ isDark, onToggleTheme }: HeaderProps) {
    return (
        <header className={styles.root}>
            <div className={`container ${styles.inner}`}>
                <a href="#" className={styles.brand}>
                    <svg
                        width="26"
                        height="26"
                        viewBox="0 0 28 28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path
                            d="M5 23C5 12.5 12.5 5 23 5C23 15.5 15.5 23 5 23Z"
                            fill="var(--pastel-mint)"
                        />
                        <path d="M5 23C11 17 17 11 23 5" />
                    </svg>
                    Herbarus
                </a>

                <nav className={styles.nav} aria-label="Разделы сайта">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href}>
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className={styles.right}>
                    <a href={CONTACTS.phoneHref} className={styles.hotline}>
                        {CONTACTS.phone}
                    </a>
                    <button
                        type="button"
                        className={styles.themeToggle}
                        onClick={onToggleTheme}
                        aria-label="Переключить тему оформления"
                    >
                        <span>{isDark ? '☀️' : '🌙'}</span>
                        <span>{isDark ? 'Светлая тема' : 'Тёмная тема'}</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
