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
                    <svg className={styles.botanicalSvg} viewBox="0 0 360 360" fill="none">
                        <circle cx="180" cy="186" r="134" fill="rgba(255, 255, 255, 0.42)" />
                        <circle cx="215" cy="150" r="88" fill="rgba(244, 227, 220, 0.48)" />

                        <path
                            d="M74 268C88 214 106 164 128 112"
                            stroke="#4F7A62"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                        />
                        <ellipse
                            cx="122"
                            cy="122"
                            rx="6"
                            ry="9"
                            transform="rotate(24 122 122)"
                            fill="#9B85BF"
                        />
                        <ellipse
                            cx="111"
                            cy="144"
                            rx="6"
                            ry="9"
                            transform="rotate(24 111 144)"
                            fill="#8972B0"
                        />
                        <ellipse
                            cx="127"
                            cy="148"
                            rx="6"
                            ry="9"
                            transform="rotate(38 127 148)"
                            fill="#A692C9"
                        />
                        <ellipse
                            cx="101"
                            cy="168"
                            rx="6"
                            ry="9"
                            transform="rotate(24 101 168)"
                            fill="#9B85BF"
                        />
                        <ellipse
                            cx="116"
                            cy="174"
                            rx="6"
                            ry="9"
                            transform="rotate(38 116 174)"
                            fill="#8972B0"
                        />

                        <path
                            d="M286 264C272 212 254 166 232 118"
                            stroke="#4F7A62"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                        />
                        <ellipse
                            cx="246"
                            cy="142"
                            rx="14"
                            ry="7"
                            transform="rotate(-32 246 142)"
                            fill="#7CA891"
                        />
                        <ellipse
                            cx="262"
                            cy="176"
                            rx="15"
                            ry="7.5"
                            transform="rotate(-28 262 176)"
                            fill="#6B9880"
                        />
                        <circle cx="234" cy="198" r="8.5" fill="#D98270" />
                        <circle cx="272" cy="214" r="7.5" fill="#E39786" />

                        <path className={styles.steamWisp} d="M150 118C142 100 158 88 150 70" />
                        <path className={styles.steamWisp} d="M180 110C172 92 188 80 180 62" />
                        <path className={styles.steamWisp} d="M210 118C202 100 218 88 210 70" />

                        <ellipse cx="180" cy="276" rx="106" ry="16" fill="#E6DEC8" />
                        <ellipse cx="180" cy="273" rx="74" ry="9" fill="#F6F2E8" />

                        <path
                            d="M244 164C272 164 282 184 282 204C282 224 270 242 242 242"
                            stroke="#D8CEBA"
                            strokeWidth="11"
                            strokeLinecap="round"
                        />
                        <path
                            d="M244 164C272 164 282 184 282 204C282 224 270 242 242 242"
                            stroke="#FAF8F5"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />

                        <path
                            d="M110 146H250V214C250 246 224 268 192 268H168C136 268 110 246 110 214V146Z"
                            fill="#FCFBF8"
                            stroke="#D4C9B4"
                            strokeWidth="2"
                        />
                        <ellipse
                            cx="180"
                            cy="146"
                            rx="70"
                            ry="12"
                            fill="#E4A459"
                            stroke="#D4C9B4"
                            strokeWidth="2"
                        />
                        <ellipse cx="180" cy="147" rx="58" ry="8" fill="#CF8638" opacity="0.55" />

                        <path
                            d="M168 148C152 168 134 190 128 212"
                            stroke="#8C7E6A"
                            strokeWidth="1.8"
                            strokeDasharray="3 2"
                        />
                        <g transform="translate(104, 210) rotate(-8)">
                            <rect width="46" height="56" rx="7" fill="#2C4C3B" />
                            <circle cx="23" cy="8" r="3" fill="#FAF8F5" />
                            <text
                                x="23"
                                y="34"
                                textAnchor="middle"
                                fill="#FFFFFF"
                                fontFamily="Cormorant Garamond, serif"
                                fontSize="8.5"
                                fontWeight="700"
                                letterSpacing="1"
                            >
                                HERBARUS
                            </text>
                        </g>
                    </svg>
                </div>
            </div>
        </section>
    );
}
