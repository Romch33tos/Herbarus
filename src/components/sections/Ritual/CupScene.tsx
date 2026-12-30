import { useCallback, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import styles from './Ritual.module.css';

interface CupSceneProps {
    isSteeping: boolean;
    isHidden: boolean;
    onBrew: () => void;
}

const MAX_PULL = 65;
const STRING_DEFAULT = 'M142 134C152 82 222 64 256 78';

function buildStringPath(dy: number): string {
    const clamped = Math.max(0, Math.min(dy, MAX_PULL));
    const endY = 78 + clamped;
    const ctrlY = 64 + clamped * 0.45;
    return `M142 134C152 82 222 ${ctrlY} 256 ${endY}`;
}

export function CupScene({ isSteeping, isHidden, onBrew }: CupSceneProps) {
    const [pullDistance, setPullDistance] = useState<number>(0);
    const [isDragging, setIsDragging] = useState<boolean>(false);
    const startYRef = useRef<number>(0);

    const handlePointerDown = useCallback(
        (e: ReactPointerEvent<HTMLButtonElement>) => {
            if (isSteeping) return;
            setIsDragging(true);
            startYRef.current = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
        },
        [isSteeping],
    );

    const handlePointerMove = useCallback(
        (e: ReactPointerEvent<HTMLButtonElement>) => {
            if (!isDragging || isSteeping) return;
            const dy = e.clientY - startYRef.current;
            setPullDistance(dy);
        },
        [isDragging, isSteeping],
    );

    const handlePointerUp = useCallback(
        (e: ReactPointerEvent<HTMLButtonElement>) => {
            if (!isDragging) return;
            setIsDragging(false);
            e.currentTarget.releasePointerCapture(e.pointerId);
            if (pullDistance >= 25) {
                onBrew();
            }
            setPullDistance(0);
        },
        [isDragging, pullDistance, onBrew],
    );

    const clampedPull = Math.max(0, Math.min(pullDistance, MAX_PULL));
    const tagTransform = `translateY(${clampedPull}px) rotate(${-clampedPull * 0.12}deg)`;
    const stringPath = clampedPull > 0 ? buildStringPath(clampedPull) : STRING_DEFAULT;
    const isIdle = !isDragging && clampedPull === 0;

    return (
        <div
            className={`${styles.cupScene} ${isSteeping ? styles.steeping : ''}`}
            style={isHidden ? { display: 'none' } : undefined}
        >
            <svg
                className={styles.cupSvg}
                width="330"
                height="285"
                viewBox="0 0 330 285"
                fill="none"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient
                        id="warmTeaGradient"
                        x1="142"
                        y1="118"
                        x2="142"
                        y2="226"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop offset="0%" stopColor="#E5A254" />
                        <stop offset="100%" stopColor="#B86928" />
                    </linearGradient>
                    <linearGradient
                        id="glassShine"
                        x1="74"
                        y1="95"
                        x2="210"
                        y2="225"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.28" />
                    </linearGradient>
                </defs>

                <path className={styles.steamWisp} d="M112 68C105 53 120 42 113 26" />
                <path className={styles.steamWisp} d="M142 62C135 47 150 36 143 20" />
                <path className={styles.steamWisp} d="M172 70C165 55 180 44 173 28" />

                <ellipse cx="142" cy="252" rx="96" ry="12" fill="rgba(44, 76, 59, 0.12)" />

                <ellipse
                    cx="142"
                    cy="242"
                    rx="94"
                    ry="16"
                    fill="#E8DFCF"
                    stroke="#C5B49B"
                    strokeWidth="1.8"
                />
                <ellipse
                    cx="142"
                    cy="239"
                    rx="64"
                    ry="9"
                    fill="#F4EFE6"
                    stroke="#D4C6B0"
                    strokeWidth="1.2"
                />

                <g transform="translate(52, 226)">
                    <path
                        d="M14 14C4 12 0 4 4 -2C12 -2 16 5 14 14Z"
                        fill="#7CA88F"
                        stroke="#3D6650"
                        strokeWidth="1.2"
                    />
                    <path
                        d="M16 15C24 9 32 10 34 16C27 19 20 18 16 15Z"
                        fill="#95BDA6"
                        stroke="#3D6650"
                        strokeWidth="1.2"
                    />
                </g>
                <g transform="translate(206, 232)">
                    <ellipse cx="0" cy="-6" rx="3" ry="5" fill="#FFFFFF" />
                    <ellipse cx="6" cy="0" rx="5" ry="3" fill="#FFFFFF" />
                    <ellipse cx="0" cy="6" rx="3" ry="5" fill="#FFFFFF" />
                    <ellipse cx="-6" cy="0" rx="5" ry="3" fill="#FFFFFF" />
                    <circle cx="0" cy="0" r="3.2" fill="#E8B84B" />
                </g>

                <path
                    d="M74 114C46 114 36 135 36 156C36 178 49 198 76 198"
                    stroke="#8CA898"
                    strokeWidth="9"
                    strokeLinecap="round"
                />
                <path
                    d="M74 114C46 114 36 135 36 156C36 178 49 198 76 198"
                    stroke="#F8F6F1"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                />

                <path
                    d="M108 226H176L170 237H114L108 226Z"
                    fill="rgba(255, 255, 255, 0.55)"
                    stroke="#8CA898"
                    strokeWidth="2"
                />

                <path
                    className={styles.waterFill}
                    d="M76 124H208V184C208 208 189 225 166 225H118C95 225 76 208 76 184V124Z"
                    fill="#EFE0C2"
                    opacity="0.62"
                />
                <ellipse cx="142" cy="124" rx="66" ry="7.5" fill="rgba(255, 245, 224, 0.55)" />

                <circle className={styles.herbParticle} cx="100" cy="188" r="4.5" fill="#D97C6A" />
                <ellipse
                    className={styles.herbParticle}
                    cx="178"
                    cy="176"
                    rx="6.5"
                    ry="3.5"
                    transform="rotate(-25 178 176)"
                    fill="#6C967F"
                />
                <circle className={styles.herbParticle} cx="162" cy="202" r="3.5" fill="#9E85C2" />
                <ellipse
                    className={styles.herbParticle}
                    cx="116"
                    cy="168"
                    rx="5.5"
                    ry="3"
                    transform="rotate(20 116 168)"
                    fill="#7CA38D"
                />
                <circle
                    className={styles.herbParticle}
                    cx="128"
                    cy="206"
                    r="2.2"
                    fill="#FFFFFF"
                    opacity="0.7"
                />
                <circle
                    className={styles.herbParticle}
                    cx="154"
                    cy="162"
                    r="2"
                    fill="#FFFFFF"
                    opacity="0.7"
                />

                <g className={styles.sachetGroup}>
                    <rect
                        x="116"
                        y="134"
                        width="52"
                        height="64"
                        rx="10"
                        fill="rgba(252, 249, 242, 0.92)"
                        stroke="#C6B59A"
                        strokeWidth="1.6"
                    />
                    <path
                        d="M116 146H168"
                        stroke="#DFD4C0"
                        strokeWidth="1.2"
                        strokeDasharray="3 2"
                    />
                    <circle cx="134" cy="163" r="4.8" fill="#6D947E" />
                    <circle cx="149" cy="175" r="5.5" fill="#D98A78" />
                    <circle cx="132" cy="182" r="4" fill="#9E88BE" />
                </g>

                <path
                    id="dynamicStringPath"
                    d={stringPath}
                    stroke="#8C7E6A"
                    strokeWidth="1.8"
                    strokeDasharray="3 2"
                />

                <path
                    d="M73 94H211V184C211 209 191 227 166 227H118C93 227 73 209 73 184V94Z"
                    stroke="#8CA898"
                    strokeWidth="2.6"
                    fill="url(#glassShine)"
                />
                <path
                    d="M84 106V180C84 195 92 208 104 214"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.65"
                />
                <ellipse
                    cx="142"
                    cy="94"
                    rx="69"
                    ry="9"
                    stroke="#8CA898"
                    strokeWidth="2.4"
                    fill="rgba(255,255,255,0.28)"
                />
            </svg>

            <button
                type="button"
                className={`${styles.tagHandle} ${isIdle ? styles.tagIdle : ''}`}
                style={{ transform: tagTransform }}
                aria-label="Потянуть за зелёный ярлычок чайного пакетика"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
            >
                <div className={styles.tagCardMini}>
                    <span className={styles.tagEyelet} />
                    <span className={styles.tagMiniLogo}>Herbarus</span>
                    <span className={styles.tagPullCue}>
                        Потяните
                        <br />
                        вниз ↓
                    </span>
                </div>
            </button>
        </div>
    );
}
