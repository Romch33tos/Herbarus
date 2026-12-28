import { useCallback, useRef, useState } from 'react';
import { LABEL_QUOTES } from '../data';
import type { LabelQuote } from '../types';

export type RitualStep = 1 | 2 | 3;

const BREW_DURATION = 1350;

export function useBrewRitual() {
    const [step, setStep] = useState<RitualStep>(1);
    const [isSteeping, setIsSteeping] = useState<boolean>(false);
    const [currentQuote, setCurrentQuote] = useState<LabelQuote>(LABEL_QUOTES[0]);
    const [suggestedTeaId, setSuggestedTeaId] = useState<string>(LABEL_QUOTES[0].teaId);
    const lastQuoteIdxRef = useRef<number>(-1);
    const timeoutRef = useRef<number | null>(null);

    const pickNextQuote = useCallback((): LabelQuote => {
        let idx: number;
        do {
            idx = Math.floor(Math.random() * LABEL_QUOTES.length);
        } while (idx === lastQuoteIdxRef.current && LABEL_QUOTES.length > 1);
        lastQuoteIdxRef.current = idx;
        return LABEL_QUOTES[idx];
    }, []);

    const runBrewingSequence = useCallback(() => {
        if (isSteeping) return;
        setIsSteeping(true);
        setStep(2);

        timeoutRef.current = window.setTimeout(() => {
            const chosen = pickNextQuote();
            setCurrentQuote(chosen);
            setSuggestedTeaId(chosen.teaId);
            setStep(3);
            setIsSteeping(false);
        }, BREW_DURATION);
    }, [isSteeping, pickNextQuote]);

    const resetRitual = useCallback(() => {
        if (timeoutRef.current !== null) {
            window.clearTimeout(timeoutRef.current);
        }
        setStep(1);
        setIsSteeping(false);
        window.setTimeout(() => {
            runBrewingSequence();
        }, 180);
    }, [runBrewingSequence]);

    return {
        step,
        isSteeping,
        currentQuote,
        suggestedTeaId,
        runBrewingSequence,
        resetRitual,
    };
}
