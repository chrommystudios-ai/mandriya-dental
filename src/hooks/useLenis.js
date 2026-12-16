import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function useLenis({ disabled = false, onVelocity } = {}) {
    const lenisRef = useRef(null);
    useEffect(() => {
        if (disabled)
            return;
        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            touchMultiplier: 1.4,
        });
        lenisRef.current = lenis;
        lenis.on('scroll', (e) => {
            ScrollTrigger.update();
            onVelocity?.(e.velocity);
        });
        const tickerFn = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
        return () => {
            gsap.ticker.remove(tickerFn);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, [disabled, onVelocity]);
    return lenisRef;
}
