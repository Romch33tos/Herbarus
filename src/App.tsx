import { useCallback, useState } from 'react';
import { Footer, Header, PaperGrain } from './components/layout';
import { Catalog, Hero, Ritual, Shops, Story } from './components/sections';
import { Toast } from './components/ui';
import { useTheme, useToast } from './hooks';
import { scrollToId, scrollToProduct } from './utils/scroll';

function App() {
    const { isDark, toggleTheme } = useTheme();
    const { message, isVisible, show } = useToast();
    const [externalHighlightId, setExternalHighlightId] = useState<string | null>(null);

    const handleGoToTea = useCallback(
        (teaId: string) => {
            setExternalHighlightId(teaId);
            scrollToId('catalog');
            window.setTimeout(() => {
                scrollToProduct(teaId);
                show('Показали подходящий купаж в коллекции');
            }, 350);
        },
        [show],
    );

    const handleHighlightConsumed = useCallback(() => {
        setExternalHighlightId(null);
    }, []);

    const handleFooterNewPrediction = useCallback(() => {
        scrollToId('ritual');
    }, []);

    return (
        <>
            <PaperGrain />
            <Header isDark={isDark} onToggleTheme={toggleTheme} />

            <main>
                <Hero />
                <Ritual onGoToTea={handleGoToTea} />
                <Story />
                <Catalog
                    externalHighlightId={externalHighlightId}
                    onHighlightConsumed={handleHighlightConsumed}
                />
                <Shops />
            </main>

            <Footer onNewPrediction={handleFooterNewPrediction} />
            <Toast message={message} isVisible={isVisible} />
        </>
    );
}

export default App;
