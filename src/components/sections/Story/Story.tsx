import { SectionIntro } from '../../ui';
import { STORY_ITEMS } from '../../../data';
import { useRevealOnScroll } from '../../../hooks';
import styles from './Story.module.css';

function StoryCard({ num, title, text }: { num: string; title: string; text: string }) {
    const ref = useRevealOnScroll<HTMLElement>();

    return (
        <article ref={ref} className={`${styles.item} fade-up`}>
            <span className={styles.num}>{num}</span>
            <h3>{title}</h3>
            <p>{text}</p>
        </article>
    );
}

export function Story() {
    return (
        <section id="story" className={styles.root}>
            <div className="container">
                <SectionIntro
                    label="О бренде Herbarus"
                    heading="Забота, которую чувствуешь в каждой детали"
                    sub="Мы верим, что внимание к себе начинается с простых вещей: тепла чашки в ладонях, тонкого аромата луговых трав и доброго слова на ярлычке."
                />

                <div className={styles.grid}>
                    {STORY_ITEMS.map((item) => (
                        <StoryCard key={item.id} num={item.num} title={item.title} text={item.text} />
                    ))}
                </div>
            </div>
        </section>
    );
}
