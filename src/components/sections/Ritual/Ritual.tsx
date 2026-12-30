import { SectionIntro } from '../../ui';
import { useBrewRitual, useRevealOnScroll } from '../../../hooks';
import { CupScene } from './CupScene';
import { RevealedTag } from './RevealedTag';
import styles from './Ritual.module.css';

interface RitualProps {
    onGoToTea: (teaId: string) => void;
}

const STEPS: Array<{ num: 1 | 2 | 3; label: string }> = [
    { num: 1, label: '1. Потяните ярлычок' },
    { num: 2, label: '2. Настой раскрывается' },
    { num: 3, label: '3. Ваше послание' },
];

export function Ritual({ onGoToTea }: RitualProps) {
    const boardRef = useRevealOnScroll<HTMLDivElement>();
    const { step, isSteeping, currentQuote, suggestedTeaId, runBrewingSequence, resetRitual } =
        useBrewRitual();

    const isRevealed = step === 3;
    const isCupHidden = isRevealed;

    return (
        <section id="ritual" className={styles.section}>
            <div className="container">
                <SectionIntro
                    label="Тёплый ритуал Herbarus"
                    heading="Послание на ярлычке"
                    sub="Потяните зелёный ярлычок вниз или нажмите кнопку, чтобы опустить саше в горячую воду и прочесть фразу, которая предназначена вам сегодня."
                />

                <div ref={boardRef} className={`${styles.board} fade-up`}>
                    <div className={styles.stepsBar} aria-hidden="true">
                        {STEPS.map((s) => (
                            <span
                                key={s.num}
                                className={`${styles.stepPill} ${step === s.num ? styles.active : ''}`}
                            >
                                {s.label}
                            </span>
                        ))}
                    </div>

                    <div className={styles.stage}>
                        <CupScene
                            isSteeping={isSteeping}
                            isHidden={isCupHidden}
                            onBrew={runBrewingSequence}
                        />

                        {!isRevealed && (
                            <p className={styles.statusText}>
                                {isSteeping
                                    ? 'Настой приобретает янтарный оттенок, раскрывается послание...'
                                    : 'Потяните за зелёный ярлычок справа или нажмите кнопку ниже'}
                            </p>
                        )}

                        {!isRevealed && (
                            <div>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    disabled={isSteeping}
                                    onClick={runBrewingSequence}
                                >
                                    {isSteeping
                                        ? 'Травы раскрывают аромат...'
                                        : 'Заварить паузу и открыть послание'}
                                </button>
                            </div>
                        )}

                        <RevealedTag
                            quote={currentQuote}
                            isVisible={isRevealed}
                            onReset={resetRitual}
                            onGoToTea={() => onGoToTea(suggestedTeaId)}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
