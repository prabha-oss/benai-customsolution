"use client";

import AvatarGroup from "@/components/ui/avatar-group";
import { useEffect, useState, useRef, useCallback } from "react";

export default function Home() {
    const [statsCounted, setStatsCounted] = useState(false);
    const [caseIndex, setCaseIndex] = useState(0);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const caseCount = 2;

    const resetTimer = useCallback(() => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setCaseIndex(prev => (prev + 1) % caseCount);
        }, 5000);
    }, []);

    useEffect(() => {
        // Scroll Reveal Logic
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

        // Stat Counter
        const statsSection = document.querySelector('#stats-section');
        if (statsSection) {
            const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !statsCounted) {
                        setStatsCounted(true);
                        document.querySelectorAll('.stat-number').forEach(el => {
                            const htmlEl = el as HTMLElement;
                            const target = parseInt(htmlEl.dataset.target || '0');
                            const suffix = htmlEl.dataset.suffix || '';
                            const duration = 1500;
                            const start = performance.now();
                            function tick(now: number) {
                                const elapsed = now - start;
                                const progress = Math.min(elapsed / duration, 1);
                                const eased = 1 - Math.pow(1 - progress, 3);
                                htmlEl.textContent = Math.round(target * eased) + suffix;
                                if (progress < 1) requestAnimationFrame(tick);
                            }
                            requestAnimationFrame(tick);
                        });
                    }
                });
            }, { threshold: 0.3 });
            statsObserver.observe(statsSection);
        }

        // Case carousel auto-scroll
        resetTimer();

        return () => {
            revealObserver.disconnect();
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [statsCounted, resetTimer]);

    const secondaryTeamMembers = [
        { id: 1, name: "Aditya", designation: "Team Member", image: "/assets/team-secondary/Aditya.webp" },
        { id: 2, name: "Agniva", designation: "Team Member", image: "/assets/team-secondary/Agniva.webp" },
        { id: 3, name: "Andrew", designation: "Team Member", image: "/assets/team-secondary/Andrew.webp" },
        { id: 4, name: "Arek Wiśniewski", designation: "Team Member", image: "/assets/team-secondary/Arek Wiśniewski.webp" },
        { id: 5, name: "Aryan", designation: "Team Member", image: "/assets/team-secondary/Aryan.webp" },
        { id: 6, name: "Ben", designation: "Team Member", image: "/assets/team-secondary/Ben.webp" },
        { id: 7, name: "Bhavek", designation: "Team Member", image: "/assets/team-secondary/Bhavek picture.webp" },
        { id: 8, name: "Duco", designation: "Team Member", image: "/assets/team-secondary/Duco.webp" },
        { id: 9, name: "Farah", designation: "Team Member", image: "/assets/team-secondary/Farah.webp" },
        { id: 10, name: "JB mesquita", designation: "Team Member", image: "/assets/team-secondary/JB mesquita.webp" },
        { id: 11, name: "JREdit", designation: "Team Member", image: "/assets/team-secondary/JREdit.webp" },
        { id: 12, name: "Jaclyn", designation: "Team Member", image: "/assets/team-secondary/Jaclyn.webp" },
        { id: 13, name: "Janiek van Zanten", designation: "Team Member", image: "/assets/team-secondary/Janiek van Zanten.webp" },
        { id: 14, name: "Jarek", designation: "Team Member", image: "/assets/team-secondary/Jarek.webp" },
        { id: 15, name: "Jay Armstrong", designation: "Team Member", image: "/assets/team-secondary/Jay Armstrong (Consultant).webp" },
        { id: 16, name: "Keith", designation: "Team Member", image: "/assets/team-secondary/Keith.webp" },
        { id: 17, name: "Maciej", designation: "Team Member", image: "/assets/team-secondary/Maciej_Kaczor.webp" },
        { id: 18, name: "Matheus Mesquita", designation: "Team Member", image: "/assets/team-secondary/Matheus Mesquita.webp" },
        { id: 19, name: "Milan", designation: "Team Member", image: "/assets/team-secondary/Milan Headshot.webp" },
        { id: 20, name: "Mitch", designation: "Team Member", image: "/assets/team-secondary/Mitch.webp" },
        { id: 21, name: "Monja", designation: "Team Member", image: "/assets/team-secondary/Monja.webp" },
        { id: 22, name: "Myles", designation: "Team Member", image: "/assets/team-secondary/Myles Headshot.webp" },
        { id: 23, name: "Naveed", designation: "Team Member", image: "/assets/team-secondary/Naveed.webp" },
        { id: 24, name: "Oskar", designation: "Team Member", image: "/assets/team-secondary/Oskar.webp" },
        { id: 25, name: "Oussama Neffeti", designation: "Team Member", image: "/assets/team-secondary/Oussama Neffeti.webp" },
        { id: 26, name: "Owen Boesveld", designation: "Team Member", image: "/assets/team-secondary/Owen Boesveld.webp" },
        { id: 27, name: "Owen", designation: "Team Member", image: "/assets/team-secondary/Owen.webp" },
        { id: 28, name: "Prabha", designation: "Team Member", image: "/assets/team-secondary/Prabha.webp" },
        { id: 29, name: "Sharique", designation: "Team Member", image: "/assets/team-secondary/Sharique.webp" },
        { id: 30, name: "Sjaak", designation: "Team Member", image: "/assets/team-secondary/Sjaak-profile.webp" },
        { id: 31, name: "Vishal", designation: "Team Member", image: "/assets/team-secondary/Vishal.webp" },
    ];

    const logos = ["Wise", "Glovo", "Monta", "Zonneplan", "GoKickflip", "AllClear Insurance", "InsureandGo", "Relevance AI", "CTOX", "Gasbot", "Mediya", "RevGen AI"];

    const timelinePhases = [
        { phase: "Phase 01", title: "Strategic Context & Leadership Alignment", desc: "We learn your business the way your CFO knows it — revenue drivers, cost structures, unit economics, and where the real bottlenecks hide.", color: "#D2ECD0" },
        { phase: "Phase 02", title: "Business Model & Operating Framework", desc: "Deep dive into how you create and deliver value. Organizational structure, core processes, value chains, and the people who actually run the company.", color: "#FDEEC4" },
        { phase: "Phase 03", title: "Market Position & Growth Initiatives", desc: "Analysis of your competitive landscape and growth levers. Where can AI create a defensible moat? We look at CAC, LTV, and churn to identify high-leverage opportunities.", color: "#E5F5F9" },
        { phase: "Phase 04", title: "Opportunity Matrix Development", desc: "We generate a comprehensive list of potential AI use cases, then score them against impact and feasibility. This creates a prioritized roadmap.", color: "#F3C1C0" },
        { phase: "Phase 05", title: "AI Readiness Assessment", desc: "Brutal honesty about your data and infrastructure. Is your data clean enough? Are your APIs robust? Do you have the right talent?", color: "#D2ECD0" },
        { phase: "Phase 06", title: "AI Solution Discovery & Prioritization", desc: "Matching problems to specific AI architectures (LLMs, Agents, RAG, Computer Vision). We select the right tools for the job.", color: "#FDEEC4" },
        { phase: "Phase 07", title: "Implementation Feasibility & ROI Analysis", desc: "Detailed cost-benefit analysis for the top prioritized solutions. We project development costs, running costs, and expected financial returns.", color: "#E5F5F9" },
        { phase: "Phase 08", title: "Risk, Compliance & Change Management", desc: "The often-ignored killer of AI projects. We address data privacy, security, regulatory compliance, and team adoption.", color: "#F3C1C0" },
    ];

    const deliverables = ["Executive Briefing", "AI Readiness Scorecard", "Opportunity Matrix", "Use Case Portfolio", "ROI Models (Top 3–5)", "90-Day Roadmap", "Strategic Recommendations Deck"];

    const nextCase = () => {
        setCaseIndex(prev => (prev + 1) % caseCount);
        resetTimer();
    };
    const prevCase = () => {
        setCaseIndex(prev => (prev - 1 + caseCount) % caseCount);
        resetTimer();
    };

    return (
        <div className="bg-[#FAF3E3] text-[#020309] font-['Montserrat',_sans-serif]">
            {/* Navigation */}
            <nav className="sticky top-0 z-[1000] bg-[#FAF3E3] border-b-2 border-[#020309] px-6">
                <div className="max-w-[1200px] mx-auto flex items-center justify-between h-[72px]">
                    <a href="#" className="flex items-center">
                        <img src="/assets/logo.svg" alt="BenAI" className="h-8 w-8" />
                        <span className="text-2xl font-bold font-['Space_Grotesk'] ml-2">BenAI</span>
                    </a>
                    <div className="hidden md:flex gap-8 items-center text-sm font-medium">
                        <a href="#services" className="hover:text-gray-600 transition-colors">Services</a>
                        <a href="#methodology" className="hover:text-gray-600 transition-colors">Methodology</a>
                        <a href="#cases" className="hover:text-gray-600 transition-colors">Case Studies</a>
                        <a href="#team" className="hover:text-gray-600 transition-colors">Team</a>
                        <a href="#testimonials" className="hover:text-gray-600 transition-colors">Testimonials</a>
                        <button className="px-6 py-2 bg-[#D2ECD0] border-2 border-[#020309] rounded-full font-['Space_Grotesk'] font-semibold shadow-[8px_8px_0px_#020309] hover:shadow-[4px_4px_0px_#020309] hover:translate-x-1 hover:translate-y-1 transition-all">
                            Book a Discovery Call
                        </button>
                    </div>
                </div>
            </nav>

            <main>
                {/* ===== HERO ===== */}
                <section className="py-20 md:py-28 px-6">
                    <div className="max-w-[1200px] mx-auto grid md:grid-cols-[1.5fr_1fr] gap-12 items-center">
                        <div className="reveal">
                            <p className="text-gray-600 font-semibold mb-4 uppercase tracking-[2px] text-sm">Enterprise AI Consulting</p>
                            <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk'] leading-[1.1] mb-6">
                                Your competitors are experimenting with AI. You should be deploying it.
                            </h1>
                            <p className="text-lg text-gray-700 mb-10 max-w-[540px] leading-relaxed">
                                BenAI gives B2B companies a strategic AI audit, implementation plan, and the team to execute — so you skip the pilot graveyard and ship systems that actually move the needle.
                            </p>
                            <div className="flex gap-4 flex-wrap">
                                <button className="px-8 py-4 bg-[#020309] text-[#FAF3E3] border-2 border-[#020309] rounded-full font-['Space_Grotesk'] font-semibold shadow-[8px_8px_0px_#020309] hover:shadow-[4px_4px_0px_#020309] hover:translate-x-1 hover:translate-y-1 transition-all">
                                    Book Your AI Strategy Call →
                                </button>
                                <a href="#methodology" className="px-8 py-4 bg-[#D2ECD0] border-2 border-[#020309] rounded-full font-['Space_Grotesk'] font-semibold shadow-[8px_8px_0px_#020309] hover:shadow-[4px_4px_0px_#020309] hover:translate-x-1 hover:translate-y-1 transition-all inline-block">
                                    See Our Methodology
                                </a>
                            </div>
                        </div>
                        <div className="relative aspect-square bg-[#E5F5F9] border-2 border-[#020309] rounded-md shadow-[8px_8px_0px_#020309] overflow-hidden reveal">
                            <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                <defs>
                                    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#e8f4fd', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#dceef8', stopOpacity: 1 }} />
                                    </linearGradient>
                                    <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
                                        <feDropShadow dx="2" dy="3" stdDeviation="4" floodOpacity="0.1" />
                                    </filter>
                                </defs>

                                <rect width="500" height="500" rx="12" fill="url(#bgGrad)" />

                                {/* Grid dots */}
                                <g opacity="0.15">
                                    {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map(x => <circle key={`t${x}`} cx={x} cy={40} r={2} fill="#1a1a1a" />)}
                                    <circle cx={40} cy={80} r={2} fill="#1a1a1a" /><circle cx={440} cy={80} r={2} fill="#1a1a1a" />
                                    {[40, 80, 120, 360, 400, 440].map(x => <circle key={`b${x}`} cx={x} cy={460} r={2} fill="#1a1a1a" />)}
                                </g>

                                {/* Connection lines */}
                                <g stroke="#1a1a1a" strokeWidth="1.5" strokeOpacity="0.12" fill="none">
                                    <line x1="130" y1="170" x2="250" y2="130" /><line x1="130" y1="170" x2="250" y2="250" />
                                    <line x1="130" y1="310" x2="250" y2="250" /><line x1="130" y1="310" x2="250" y2="370" />
                                    <line x1="250" y1="130" x2="370" y2="200" /><line x1="250" y1="250" x2="370" y2="200" />
                                    <line x1="250" y1="250" x2="370" y2="320" /><line x1="250" y1="370" x2="370" y2="320" />
                                </g>

                                {/* Animated flow lines */}
                                <g stroke="#4a9e6f" strokeWidth="2" strokeDasharray="6 4" fill="none" opacity="0.4">
                                    <line x1="130" y1="170" x2="250" y2="130"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="2s" repeatCount="indefinite" /></line>
                                    <line x1="250" y1="250" x2="370" y2="200"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="2.5s" repeatCount="indefinite" /></line>
                                    <line x1="250" y1="370" x2="370" y2="320"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.8s" repeatCount="indefinite" /></line>
                                </g>

                                {/* Node 1: Data Input */}
                                <g filter="url(#softShadow)">
                                    <rect x="90" y="130" width="80" height="80" rx="12" fill="#C8E6C0" stroke="#1a1a1a" strokeWidth="2" />
                                    <ellipse cx="130" cy="157" rx="18" ry="7" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <path d="M112 157 L112 183 Q112 190 130 190 Q148 190 148 183 L148 157" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <path d="M112 170 Q112 177 130 177 Q148 177 148 170" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
                                </g>

                                {/* Node 2: Process Input */}
                                <g filter="url(#softShadow)">
                                    <rect x="90" y="270" width="80" height="80" rx="12" fill="#F5DFA7" stroke="#1a1a1a" strokeWidth="2" />
                                    <circle cx="130" cy="310" r="14" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <circle cx="130" cy="310" r="5" fill="#1a1a1a" opacity="0.3" />
                                    <line x1="130" y1="293" x2="130" y2="299" stroke="#1a1a1a" strokeWidth="2" />
                                    <line x1="130" y1="321" x2="130" y2="327" stroke="#1a1a1a" strokeWidth="2" />
                                    <line x1="113" y1="310" x2="119" y2="310" stroke="#1a1a1a" strokeWidth="2" />
                                    <line x1="141" y1="310" x2="147" y2="310" stroke="#1a1a1a" strokeWidth="2" />
                                </g>

                                {/* Central AI Engine */}
                                <g filter="url(#softShadow)">
                                    <rect x="210" y="90" width="80" height="80" rx="12" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
                                    <rect x="225" y="110" width="30" height="30" rx="4" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <circle cx="240" cy="125" r="6" fill="#4a9e6f" opacity="0.6" />
                                    <line x1="225" y1="118" x2="218" y2="118" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <line x1="225" y1="132" x2="218" y2="132" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <line x1="255" y1="118" x2="262" y2="118" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <line x1="255" y1="132" x2="262" y2="132" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <line x1="233" y1="110" x2="233" y2="103" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <line x1="247" y1="110" x2="247" y2="103" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <line x1="233" y1="140" x2="233" y2="147" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <line x1="247" y1="140" x2="247" y2="147" stroke="#1a1a1a" strokeWidth="1.5" />
                                    <text x="240" y="162" textAnchor="middle" fontSize="9" fontFamily="Inter, sans-serif" fill="#1a1a1a" opacity="0.6">AI ENGINE</text>
                                </g>

                                {/* Analyze Node */}
                                <g filter="url(#softShadow)">
                                    <rect x="210" y="210" width="80" height="80" rx="12" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
                                    <circle cx="235" cy="237" r="5" fill="#4a9e6f" opacity="0.5" />
                                    <circle cx="255" cy="237" r="5" fill="#d4a843" opacity="0.5" />
                                    <circle cx="245" cy="257" r="5" fill="#c67070" opacity="0.5" />
                                    <line x1="235" y1="237" x2="255" y2="237" stroke="#1a1a1a" strokeWidth="1" opacity="0.3" />
                                    <line x1="235" y1="237" x2="245" y2="257" stroke="#1a1a1a" strokeWidth="1" opacity="0.3" />
                                    <line x1="255" y1="237" x2="245" y2="257" stroke="#1a1a1a" strokeWidth="1" opacity="0.3" />
                                    <text x="250" y="280" textAnchor="middle" fontSize="9" fontFamily="Inter, sans-serif" fill="#1a1a1a" opacity="0.6">ANALYZE</text>
                                </g>

                                {/* Automate Node */}
                                <g filter="url(#softShadow)">
                                    <rect x="210" y="330" width="80" height="80" rx="12" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2" />
                                    <polygon points="245,348 235,365 243,365 237,382 253,360 245,360 250,348" fill="#d4a843" stroke="#1a1a1a" strokeWidth="1" opacity="0.7" />
                                    <text x="250" y="400" textAnchor="middle" fontSize="9" fontFamily="Inter, sans-serif" fill="#1a1a1a" opacity="0.6">AUTOMATE</text>
                                </g>

                                {/* Analytics Output */}
                                <g filter="url(#softShadow)">
                                    <rect x="330" y="160" width="80" height="80" rx="12" fill="#C8E6C0" stroke="#1a1a1a" strokeWidth="2" />
                                    <rect x="348" y="190" width="10" height="20" rx="2" fill="#1a1a1a" opacity="0.25" />
                                    <rect x="361" y="180" width="10" height="30" rx="2" fill="#1a1a1a" opacity="0.35" />
                                    <rect x="374" y="170" width="10" height="40" rx="2" fill="#4a9e6f" opacity="0.6" />
                                    <polyline points="348,205 360,195 374,180" fill="none" stroke="#1a1a1a" strokeWidth="1.5" opacity="0.5" />
                                </g>

                                {/* ROI Output */}
                                <g filter="url(#softShadow)">
                                    <rect x="330" y="280" width="80" height="80" rx="12" fill="#F0B8B8" stroke="#1a1a1a" strokeWidth="2" />
                                    <circle cx="370" cy="315" r="18" fill="none" stroke="#1a1a1a" strokeWidth="1.5" opacity="0.25" />
                                    <circle cx="370" cy="315" r="12" fill="none" stroke="#1a1a1a" strokeWidth="1.5" opacity="0.35" />
                                    <circle cx="370" cy="315" r="6" fill="#c67070" opacity="0.5" stroke="#1a1a1a" strokeWidth="1" />
                                    <text x="370" y="348" textAnchor="middle" fontSize="9" fontFamily="Inter, sans-serif" fill="#1a1a1a" opacity="0.6">ROI</text>
                                </g>

                                {/* Labels */}
                                <g>
                                    <rect x="55" y="100" width="50" height="20" rx="10" fill="#1a1a1a" opacity="0.07" />
                                    <text x="80" y="114" textAnchor="middle" fontSize="8" fontFamily="Inter, sans-serif" fill="#1a1a1a" opacity="0.45">DATA</text>
                                </g>
                                <g>
                                    <rect x="55" y="240" width="55" height="20" rx="10" fill="#1a1a1a" opacity="0.07" />
                                    <text x="82" y="254" textAnchor="middle" fontSize="8" fontFamily="Inter, sans-serif" fill="#1a1a1a" opacity="0.45">PROCESS</text>
                                </g>
                                <g>
                                    <rect x="390" y="140" width="65" height="20" rx="10" fill="#1a1a1a" opacity="0.07" />
                                    <text x="422" y="154" textAnchor="middle" fontSize="8" fontFamily="Inter, sans-serif" fill="#1a1a1a" opacity="0.45">INSIGHTS</text>
                                </g>
                                <g>
                                    <rect x="395" y="260" width="55" height="20" rx="10" fill="#1a1a1a" opacity="0.07" />
                                    <text x="422" y="274" textAnchor="middle" fontSize="8" fontFamily="Inter, sans-serif" fill="#1a1a1a" opacity="0.45">RESULTS</text>
                                </g>

                                {/* Pulse animation */}
                                <circle cx="240" cy="125" r="8" fill="none" stroke="#4a9e6f" strokeWidth="1" opacity="0.3">
                                    <animate attributeName="r" values="8;14;8" dur="3s" repeatCount="indefinite" />
                                    <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
                                </circle>

                                {/* Corner accents */}
                                <path d="M20 30 L20 20 L30 20" fill="none" stroke="#1a1a1a" strokeWidth="1.5" opacity="0.15" />
                                <path d="M470 480 L480 480 L480 470" fill="none" stroke="#1a1a1a" strokeWidth="1.5" opacity="0.15" />
                                <path d="M20 470 L20 480 L30 480" fill="none" stroke="#1a1a1a" strokeWidth="1.5" opacity="0.15" />
                                <path d="M470 30 L480 20 L480 30" fill="none" stroke="#1a1a1a" strokeWidth="1.5" opacity="0.15" />
                            </svg>
                        </div>
                    </div>
                    <div className="max-w-[1200px] mx-auto mt-16 pt-10 border-t border-black/10 reveal">
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-[2px]">Trusted by 50+ innovative &amp; enterprise brands</p>
                    </div>
                </section>

                {/* ===== LOGO BAR ===== */}
                <div className="py-10 overflow-hidden border-y-2 border-[#020309] bg-[#FAF3E3]">
                    <div className="overflow-hidden relative">
                        <div className="flex gap-[60px] animate-scroll-logos w-max hover:[animation-play-state:paused]">
                            {[...logos, ...logos].map((name, i) => (
                                <span key={i} className="flex items-center gap-2 whitespace-nowrap font-['Space_Grotesk'] font-semibold text-base text-gray-400">
                                    <span className="w-2.5 h-2.5 bg-gray-300 rounded-full shrink-0"></span>
                                    {name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ===== PROBLEM → SOLUTION ===== */}
                <section className="py-24 px-6">
                    <div className="max-w-[1200px] mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk'] text-center mb-4 reveal">The gap between AI hype and AI results</h2>
                        <p className="text-lg text-gray-600 text-center max-w-[650px] mx-auto mb-12 reveal">Most companies know they need AI. Few know how to make it work. Here&apos;s the difference.</p>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="p-10 bg-[#F3C1C0] border-2 border-[#020309] rounded-md shadow-[8px_8px_0px_#020309] hover:shadow-[10px_10px_0px_#020309] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all reveal">
                                <h3 className="text-2xl font-bold font-['Space_Grotesk'] mb-6">The AI Gap</h3>
                                <ul className="flex flex-col gap-4">
                                    {[
                                        "87% of AI projects never make it past pilot — yours might be one of them",
                                        "Your team is drowning in tool demos but shipping nothing to production",
                                        "Consultants hand you a strategy PDF and disappear before anything gets built",
                                        "No one has mapped AI to your actual P&L, unit economics, or growth levers"
                                    ].map((item, i) => (
                                        <li key={i} className="text-[15px] leading-relaxed pl-6 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-[#020309] before:rounded-sm">{item}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="p-10 bg-[#D2ECD0] border-2 border-[#020309] rounded-md shadow-[8px_8px_0px_#020309] hover:shadow-[10px_10px_0px_#020309] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all reveal">
                                <h3 className="text-2xl font-bold font-['Space_Grotesk'] mb-6">The BenAI Way</h3>
                                <ul className="flex flex-col gap-4">
                                    {[
                                        "Proprietary 8-phase audit starts with your business model, not the technology",
                                        "We don't just recommend — we build, deploy, train your team, and stay",
                                        "Every engagement is tied to ROI metrics you already track and care about",
                                        "From C-suite strategy to hands-on implementation, one team end to end"
                                    ].map((item, i) => (
                                        <li key={i} className="text-[15px] leading-relaxed pl-6 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-[#020309] before:rounded-sm">{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ===== SERVICES ===== */}
                <section className="py-24 px-6 bg-[#020309] text-[#FAF3E3]" id="services">
                    <div className="max-w-[1200px] mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk'] text-center mb-4 reveal">Everything you need to become an AI-first company</h2>
                        <p className="text-lg text-white/70 text-center max-w-[650px] mx-auto mb-12 reveal">Expert guidance, production-grade implementation, and hands-on training — under one roof.</p>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: "🧭", title: "AI Consulting", desc: "We map your entire business to find where AI creates real leverage — not where it sounds impressive. Strategy at the C-suite level, grounded in unit economics and operational reality." },
                                { icon: "⚙️", title: "AI Implementation", desc: "Custom-built automation, agentic AI workflows, and intelligent systems that integrate with your existing stack. Production-ready from day one — not prototype-grade demos." },
                                { icon: "🎓", title: "AI Training", desc: "Your team learns to own the systems we build. Hands-on workshops and ongoing enablement that stick — so you build capability, not dependency." },
                            ].map((service, i) => (
                                <div key={i} className="p-10 border-2 border-white/20 rounded-md bg-white/5 hover:bg-white/10 hover:-translate-y-1 transition-all reveal">
                                    <div className="text-4xl mb-5">{service.icon}</div>
                                    <h3 className="text-[22px] font-bold font-['Space_Grotesk'] mb-3">{service.title}</h3>
                                    <p className="text-[15px] text-white/70 leading-relaxed">{service.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ===== METHODOLOGY (TIMELINE) ===== */}
                <section className="py-24 px-6 overflow-hidden" id="methodology">
                    <div className="max-w-[1200px] mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk'] text-center mb-4 reveal">The 8-Phase AI Audit</h2>
                        <p className="text-[17px] text-gray-600 text-center max-w-[700px] mx-auto mb-16 leading-relaxed reveal">
                            Most AI consultants skip the homework. We don&apos;t. Our methodology dissects your business before we write a single line of code.
                        </p>

                        <div className="relative max-w-[1000px] mx-auto py-10">
                            {/* Timeline center line */}
                            <div className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,#ccc_0px,#ccc_10px,transparent_10px,transparent_20px)] hidden md:block"></div>

                            {timelinePhases.map((phase, i) => (
                                <div key={i} className={`flex ${i % 2 === 0 ? 'md:justify-end' : 'md:justify-start md:ml-auto'} pb-16 relative md:w-1/2 reveal`}>
                                    {/* Marker dot */}
                                    <div className={`hidden md:block absolute top-8 ${i % 2 === 0 ? '-right-[10px]' : '-left-[10px]'} w-5 h-5 bg-[#020309] border-2 border-[#FAF3E3] rounded-full z-10 shadow-[0_0_0_4px_white]`}></div>

                                    <div
                                        className={`bg-white p-8 border-2 border-[#020309] rounded-md shadow-[8px_8px_0px_#020309] hover:-translate-y-1 hover:shadow-[10px_10px_0px_#020309] transition-all w-full max-w-[440px] ${i % 2 === 0 ? 'md:mr-10 md:text-right' : 'md:ml-10 md:text-left'}`}
                                        style={{ borderTopWidth: '6px', borderTopColor: phase.color }}
                                    >
                                        <span className="font-['Space_Grotesk'] font-bold text-sm tracking-wider uppercase text-gray-500 block mb-2">{phase.phase}</span>
                                        <h3 className="text-xl font-bold font-['Space_Grotesk'] mb-4 leading-tight">{phase.title}</h3>
                                        <p className="text-[15px] text-gray-600 leading-relaxed">{phase.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Deliverables Strip */}
                        <div className="max-w-[800px] mx-auto bg-[#020309] text-[#FAF3E3] border-2 border-[#020309] rounded-md p-8 shadow-[8px_8px_0px_#020309] relative z-[2] reveal">
                            <h3 className="text-[22px] font-bold font-['Space_Grotesk'] mb-5">What You Walk Away With</h3>
                            <div className="flex flex-wrap gap-2.5">
                                {deliverables.map((d, i) => (
                                    <span key={i} className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-[13px] font-medium">{d}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ===== CASE STUDIES ===== */}
                <section className="py-24 px-6 bg-[#020309] text-[#FAF3E3] overflow-hidden" id="cases">
                    <div className="max-w-[1200px] mx-auto">
                        <div className="mb-12 reveal">
                            <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk'] mb-2">Companies enhancing the buyer experience</h2>
                            <p className="text-lg text-white/70">AI systems in production, driving measurable outcomes.</p>
                        </div>

                        <div className="overflow-hidden rounded-3xl reveal">
                            <div className="flex transition-transform duration-600 ease-[cubic-bezier(0.25,1,0.5,1)]" style={{ transform: `translateX(-${caseIndex * 100}%)` }}>
                                {/* Case 1 */}
                                <article className="flex-shrink-0 w-full flex flex-col md:flex-row bg-[#FAF3E3] text-[#020309] rounded-3xl overflow-hidden">
                                    <div className="flex-1 p-10 md:p-16 flex flex-col justify-center border-r border-black/10">
                                        <div className="text-6xl text-[#D2ECD0] font-serif leading-none mb-8">&ldquo;</div>
                                        <p className="font-['Space_Grotesk'] text-xl md:text-[28px] leading-[1.4] mb-8 font-medium">
                                            From day one, the Ovidius team moved fast. Together, we built something <span className="bg-[#D2ECD0] px-1">truly cutting-edge</span> that will be a major unlock for our business.
                                        </p>
                                        <div className="mt-auto">
                                            <div className="font-extrabold text-xl uppercase tracking-tight mb-2">GOKICKFLIP</div>
                                            <div className="text-sm text-gray-500 font-medium">Renaud, Founder & CEO</div>
                                        </div>
                                    </div>
                                    <div className="flex-1 p-10 md:p-16 flex flex-col justify-center bg-[#F2EBD9]">
                                        <div className="mb-8">
                                            <div className="text-lg font-bold mb-3 flex items-center gap-3"><span className="text-gray-500">⚲</span> Challenge</div>
                                            <p className="text-[15px] text-gray-600 leading-relaxed">GoKickflip needed to scale content production from 4 articles/month without adding headcount. Manual process was too slow and expensive ($700/article).</p>
                                        </div>
                                        <div className="mb-8">
                                            <div className="text-lg font-bold mb-3 flex items-center gap-3"><span className="text-gray-500">✓</span> Solution</div>
                                            <p className="text-[15px] text-gray-600 leading-relaxed">We built a fully automated, multi-agent content pipeline running on n8n. The 3-stage system turns a keyword into a publish-ready article in 29 minutes.</p>
                                        </div>
                                        <div className="font-['Space_Grotesk'] text-5xl font-bold my-4">Cost down 98%</div>
                                        <a href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-[#020309] rounded-md text-[#020309] font-semibold text-[15px] hover:bg-[#020309] hover:text-[#FAF3E3] transition-all w-fit">View Case Study <span className="text-lg">→</span></a>
                                    </div>
                                </article>

                                {/* Case 2 */}
                                <article className="flex-shrink-0 w-full flex flex-col md:flex-row bg-[#FAF3E3] text-[#020309] rounded-3xl overflow-hidden">
                                    <div className="flex-1 p-10 md:p-16 flex flex-col justify-center border-r border-black/10">
                                        <div className="text-6xl text-[#D2ECD0] font-serif leading-none mb-8">&ldquo;</div>
                                        <p className="font-['Space_Grotesk'] text-xl md:text-[28px] leading-[1.4] mb-8 font-medium">
                                            The accuracy of the multi-brand content engine is <span className="bg-[#FDEEC4] px-1">beyond expectation</span>. It handles regulatory compliance better than our manual reviews.
                                        </p>
                                        <div className="mt-auto">
                                            <div className="font-extrabold text-xl uppercase tracking-tight mb-2">IES LIMITED</div>
                                            <div className="text-sm text-gray-500 font-medium">Sarah J., VP of Marketing</div>
                                        </div>
                                    </div>
                                    <div className="flex-1 p-10 md:p-16 flex flex-col justify-center bg-[#F2EBD9]">
                                        <div className="mb-8">
                                            <div className="text-lg font-bold mb-3 flex items-center gap-3"><span className="text-gray-500">⚲</span> Challenge</div>
                                            <p className="text-[15px] text-gray-600 leading-relaxed">Managing consistent brand voice and compliance across 4 sub-brands in 3 different regulatory regions was creating a massive bottleneck.</p>
                                        </div>
                                        <div className="mb-8">
                                            <div className="text-lg font-bold mb-3 flex items-center gap-3"><span className="text-gray-500">✓</span> Solution</div>
                                            <p className="text-[15px] text-gray-600 leading-relaxed">Custom fine-tuned LLM router that detects brand context and applies specific compliance guardrails before generating any output.</p>
                                        </div>
                                        <div className="font-['Space_Grotesk'] text-5xl font-bold my-4">12x Output</div>
                                        <a href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-[#020309] rounded-md text-[#020309] font-semibold text-[15px] hover:bg-[#020309] hover:text-[#FAF3E3] transition-all w-fit">View Case Study <span className="text-lg">→</span></a>
                                    </div>
                                </article>
                            </div>

                            {/* Carousel Controls */}
                            <div className="flex items-center justify-center gap-6 mt-8">
                                <button onClick={prevCase} className="w-12 h-12 border border-white/30 rounded-md bg-transparent text-[#FAF3E3] text-2xl flex items-center justify-center hover:bg-[#FAF3E3] hover:text-[#020309] transition-all">←</button>
                                <div className="flex gap-3">
                                    {[0, 1].map(idx => (
                                        <div key={idx} onClick={() => { setCaseIndex(idx); resetTimer(); }} className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${caseIndex === idx ? 'bg-[#FAF3E3] scale-125' : 'bg-white/30'}`}></div>
                                    ))}
                                </div>
                                <button onClick={nextCase} className="w-12 h-12 border border-white/30 rounded-md bg-transparent text-[#FAF3E3] text-2xl flex items-center justify-center hover:bg-[#FAF3E3] hover:text-[#020309] transition-all">→</button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ===== TEAM ===== */}
                <section className="py-24 px-6 bg-[#020309] text-[#FAF3E3]" id="team">
                    <div className="max-w-[1200px] mx-auto text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk'] mb-6 reveal">The operators behind your AI transformation</h2>
                        <p className="text-lg text-white/70 max-w-[650px] mx-auto reveal">We don&apos;t just advise. We build, code, and deploy. Our team of experts turns complex AI concepts into production-ready assets.</p>
                    </div>

                    <div className="max-w-[1200px] mx-auto">
                        {/* Major Team Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-20">
                            {[
                                { name: "Owen", role: "CEO", img: "/assets/team/owen.webp", bg: "bg-[#D2ECD0]" },
                                { name: "Ben", role: "CMO", img: "/assets/team/Ben.webp", bg: "bg-[#FDEEC4]" },
                                { name: "Oskar", role: "CRO", img: "/assets/team/oskar.webp", bg: "bg-[#E5F5F9]" },
                                { name: "Jason", role: "COO", img: null, bg: "bg-[#F3C1C0]", initial: "J" },
                                { name: "Maciej", role: "CTO", img: "/assets/team/macehi.webp", bg: "bg-[#D2ECD0]" },
                            ].map((member, i) => (
                                <div key={i} className="bg-[#FAF3E3] text-[#020309] p-4 rounded-md border-2 border-[#020309] shadow-[8px_8px_0px_#020309] reveal">
                                    <div className={`aspect-square rounded-md border-2 border-[#020309] mb-4 overflow-hidden flex items-center justify-center ${member.bg}`}>
                                        {member.img ? (
                                            <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-4xl font-bold">{member.initial}</span>
                                        )}
                                    </div>
                                    <div className="font-bold font-['Space_Grotesk']">{member.name}</div>
                                    <div className="text-xs text-gray-600 font-semibold uppercase tracking-wider">{member.role}</div>
                                </div>
                            ))}
                        </div>

                        {/* Secondary Team Section */}
                        <div className="text-center reveal">
                            <p className="text-white/50 text-sm font-semibold uppercase tracking-[2px] mb-8">Backed by a global network of AI specialists</p>
                            <AvatarGroup
                                items={secondaryTeamMembers}
                                maxVisible={10}
                                size="lg"
                                className="scale-110"
                            />
                        </div>
                    </div>
                </section>

                {/* ===== STATS BAR ===== */}
                <section className="py-16 border-y-2 border-[#020309] bg-[#FAF3E3]" id="stats-section">
                    <div className="max-w-[1200px] mx-auto px-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            {[
                                { target: 50, suffix: "+", label: "Clients Served" },
                                { target: 8, suffix: "", label: "Phase Methodology" },
                                { target: 98, suffix: "%", label: "Max Cost Reduction" },
                                { target: 3, suffix: "", label: "Continents" },
                            ].map((stat, i) => (
                                <div key={i} className="reveal">
                                    <div className="stat-number font-['Space_Grotesk'] text-4xl md:text-6xl font-bold" data-target={stat.target} data-suffix={stat.suffix}>0</div>
                                    <div className="text-[15px] text-gray-500 mt-1">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ===== CTA SECTION ===== */}
                <section className="py-24 px-6 bg-[#FDEEC4] text-center border-y-2 border-[#020309]">
                    <div className="max-w-[1200px] mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk'] mb-5 reveal">Stop experimenting. Start deploying.</h2>
                        <p className="text-lg text-gray-600 max-w-[550px] mx-auto mb-10 leading-relaxed reveal">
                            Book a 30-minute strategy call. We&apos;ll tell you exactly where AI fits in your business — and where it doesn&apos;t.
                        </p>
                        <button className="px-8 py-4 bg-[#020309] text-[#FAF3E3] border-2 border-[#020309] rounded-full font-['Space_Grotesk'] font-semibold shadow-[8px_8px_0px_#020309] hover:shadow-[4px_4px_0px_#020309] hover:translate-x-1 hover:translate-y-1 transition-all reveal">
                            Book Your Free Strategy Call →
                        </button>
                    </div>
                </section>

                {/* ===== TESTIMONIALS ===== */}
                <section className="py-24 px-6" id="testimonials">
                    <div className="max-w-[1200px] mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk'] text-center mb-4 reveal">What our clients say</h2>
                        <p className="text-lg text-gray-600 text-center max-w-[650px] mx-auto mb-12 reveal">Don&apos;t take our word for it — hear from the teams we&apos;ve worked with.</p>
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { quote: "Working with Owen and the Ovidius team has been a seamless experience; they are incredibly responsive and adapted quickly to our specific requirements. By leveraging their AI-driven content for our travel insurance sites, we've completely phased out our reliance on external agencies and freelancers.", name: "Bhavek Rughani", role: "Head of Marketing · AllClear Insurance / InsureandGo", initial: "B", bg: "bg-[#E5F5F9]", avatarBg: "bg-[#D2ECD0]" },
                                { quote: "From day one, the Ovidius team moved fast, thought big, and executed with precision. Together, we built something truly cutting-edge that will be a major unlock for our business and change how we operate and grow.", name: "Renaud", role: "Founder & CEO · GoKickflip", initial: "R", bg: "bg-[#D2ECD0]", avatarBg: "bg-[#FDEEC4]" },
                                { quote: "Ben and the team have been outstanding at designing AI Agent Solutions to solve complex SEO problems of our team. The quality of their output is impressive.", name: "Aman Saxena", role: "SEO Content Manager · Wise", initial: "A", bg: "bg-[#FDEEC4]", avatarBg: "bg-[#E5F5F9]" },
                                { quote: "We've done 3 AI projects with Ben AI and honestly, we could've never imagined it would be that good. They all exceed what I thought they were going to be. Our team is happier, more efficient, and customers love it.", name: "Ross Sedawie", role: "COO", initial: "R", bg: "bg-[#F3C1C0]", avatarBg: "bg-[#D2ECD0]" },
                            ].map((t, i) => (
                                <div key={i} className={`p-8 border-2 border-[#020309] rounded-md shadow-[8px_8px_0px_#020309] border-l-[6px] hover:shadow-[10px_10px_0px_#020309] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all ${t.bg} reveal`}>
                                    <p className="text-[15px] leading-relaxed mb-5 italic">&ldquo;{t.quote}&rdquo;</p>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-11 h-11 rounded-md border-2 border-[#020309] flex items-center justify-center font-['Space_Grotesk'] font-bold text-lg shrink-0 ${t.avatarBg}`}>{t.initial}</div>
                                        <div>
                                            <div className="font-['Space_Grotesk'] font-semibold text-[15px]">{t.name}</div>
                                            <div className="text-[13px] text-gray-500">{t.role}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* ===== FOOTER ===== */}
            <footer className="bg-[#020309] text-[#FAF3E3] pt-20">
                <div className="max-w-[1200px] mx-auto px-6">
                    <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
                        <div>
                            <img src="/assets/logo.svg" alt="BenAI" className="h-10 w-10 invert" />
                            <span className="text-2xl font-bold font-['Space_Grotesk'] ml-2">BenAI</span>
                            <p className="text-sm text-white/60 mt-3 leading-relaxed max-w-[280px]">Become an AI-first company with expert consulting, implementation, and training.</p>
                        </div>
                        <div>
                            <h4 className="text-sm uppercase tracking-wider text-white/40 mb-5 font-semibold">Solutions</h4>
                            <ul className="flex flex-col gap-2.5">
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">AI Consulting</a></li>
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">AI Implementation</a></li>
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">AI Training</a></li>
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">AI SEO System</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm uppercase tracking-wider text-white/40 mb-5 font-semibold">Resources</h4>
                            <ul className="flex flex-col gap-2.5">
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Case Studies</a></li>
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm uppercase tracking-wider text-white/40 mb-5 font-semibold">Connect</h4>
                            <ul className="flex flex-col gap-2.5">
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">LinkedIn</a></li>
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">YouTube</a></li>
                                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">X / Twitter</a></li>
                                <li><a href="mailto:ben@benai.co" className="text-sm text-white/70 hover:text-white transition-colors">ben@benai.co</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-16 py-6 border-t border-white/10 flex flex-col md:flex-row justify-between text-[13px] text-white/40">
                        <span>© 2025 BenAI. All rights reserved.</span>
                        <span><a href="#" className="hover:text-white transition-colors">Privacy Policy</a> · <a href="#" className="hover:text-white transition-colors">Terms of Service</a></span>
                    </div>
                </div>
            </footer>

            <style jsx global>{`
                .reveal {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: opacity 0.7s ease, transform 0.7s ease;
                }
                .reveal.visible {
                    opacity: 1;
                    transform: translateY(0);
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-12px) rotate(3deg); }
                }
                .animate-float {
                    animation: float 4s ease-in-out infinite;
                }
                @keyframes scrollLogos {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll-logos {
                    animation: scrollLogos 30s linear infinite;
                }
            `}</style>
        </div>
    );
}
