import { SectionIntro } from '../../ui';
import { SHOPS } from '../../../data';
import { useRevealOnScroll } from '../../../hooks';
import { ShopTile } from './ShopTile';
import styles from './Shops.module.css';

export function Shops() {
    const gridRef = useRevealOnScroll<HTMLDivElement>();

    return (
        <section id="shops" className={styles.section}>
            <div className="container">
                <SectionIntro
                    label="Любимый чай рядом"
                    heading="Где заказать чай Herbarus"
                    sub="Приобретайте оригинальные купажи на официальных площадках, в сервисах экспресс-доставки и супермаркетах."
                />

                <div ref={gridRef} className={`${styles.grid} fade-up`}>
                    {SHOPS.map((shop) => (
                        <ShopTile key={shop.id} shop={shop} />
                    ))}
                </div>
            </div>
        </section>
    );
}
