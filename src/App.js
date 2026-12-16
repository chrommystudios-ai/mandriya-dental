import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Doctor } from './components/Doctor';
import { WhyUs } from './components/WhyUs';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { Preloader } from './components/Preloader';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollTimeline } from './hooks/useScrollTimeline';
export function App() {
    const reducedMotion = useReducedMotion();
    const scrollVelocityRef = useRef(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState('');
    const [preloaderPhase, setPreloaderPhase] = useState('counting');
    const handleVelocity = useCallback((velocity) => {
        scrollVelocityRef.current = velocity;
    }, []);
    const lenisRef = useLenis({
        disabled: reducedMotion || preloaderPhase !== 'done',
        onVelocity: handleVelocity,
    });
    useScrollTimeline({ reducedMotion });
    const scrollToSection = useCallback((href) => {
        if (href === '#home') {
            if (lenisRef.current) {
                lenisRef.current.scrollTo(0);
            }
            else {
                window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
            }
            return;
        }
        const target = document.querySelector(href);
        if (!target)
            return;
        const header = document.querySelector('header');
        const headerHeight = header ? header.getBoundingClientRect().height : 80;
        const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight);
        if (lenisRef.current) {
            lenisRef.current.scrollTo(targetTop);
        }
        else {
            window.scrollTo({
                top: targetTop,
                behavior: reducedMotion ? 'auto' : 'smooth',
            });
        }
    }, [lenisRef, reducedMotion]);
    const openBookingModal = useCallback((serviceTitle = '') => {
        setSelectedService(serviceTitle);
        setModalOpen(true);
    }, []);
    return (_jsxs("div", { className: "relative min-h-screen", children: [_jsx("a", { href: "#main-content", className: "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-[#7CB342] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg", children: "Skip to main content" }), _jsx(Preloader, { phase: preloaderPhase, onPhaseChange: setPreloaderPhase, reducedMotion: reducedMotion }), _jsx(Navbar, { onBookClick: () => openBookingModal(), onNavigate: scrollToSection, preloaderPhase: preloaderPhase }), _jsxs("main", { id: "main-content", children: [_jsx(Hero, { onBookClick: () => openBookingModal(), reducedMotion: reducedMotion }), _jsx(Services, { onSelectService: (title) => openBookingModal(title), reducedMotion: reducedMotion }), _jsx(Doctor, { onBookClick: () => openBookingModal('Dental Consultation'), reducedMotion: reducedMotion }), _jsx(WhyUs, { reducedMotion: reducedMotion }), _jsx(Reviews, { scrollVelocityRef: scrollVelocityRef, reducedMotion: reducedMotion }), _jsx(Contact, { onBookClick: () => openBookingModal(), reducedMotion: reducedMotion })] }), _jsx(Footer, { onNavigate: scrollToSection }), _jsx(AppointmentModal, { isOpen: modalOpen, initialService: selectedService, onClose: () => setModalOpen(false) })] }));
}
export default App;
