import { caseStudies } from "@/data/case-studies";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return caseStudies.map((cs) => ({
        slug: cs.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const study = caseStudies.find(cs => cs.slug === slug);
    if (!study) return { title: 'Case Study Not Found' };

    return {
        title: `${study.company} Case Study | Ovidius`,
        description: study.challenge,
    };
}

export default async function CaseStudyPage({ params }: Props) {
    const { slug } = await params;
    const study = caseStudies.find(cs => cs.slug === slug);

    if (!study) {
        notFound();
    }

    return (
        <div className="bg-[#FAF3E3] text-[#020309] font-['Montserrat',_sans-serif] min-h-screen">
            {/* Navigation */}
            <nav className="sticky top-0 z-[1000] bg-[#FAF3E3] border-b-2 border-[#020309] px-6">
                <div className="max-w-[1200px] mx-auto flex items-center justify-between h-[72px]">
                    <Link href="/" className="flex items-center">
                        <img src="/assets/ovidius-logo.png" alt="Ovidius" className="h-8 w-8 object-contain" />
                        <span className="text-2xl font-bold font-['Space_Grotesk'] ml-2">Ovidius</span>
                    </Link>
                    <Link href="/" className="text-sm font-bold font-['Space_Grotesk'] hover:underline">
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            <main className="py-16 px-6">
                <div className="max-w-[1000px] mx-auto">
                    {/* Hero Section */}
                    <div className="mb-16">
                        <div className="inline-block px-4 py-1.5 bg-[#white] border-2 border-[#020309] rounded-full text-xs font-bold uppercase tracking-wider mb-6 shadow-[4px_4px_0px_#020309]">
                            Case Study: {study.industry}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk'] mb-8 leading-[1.1]">
                            How we helped {study.company} achieve <span className="bg-[#D2ECD0] px-2">{study.headline}</span>
                        </h1>

                        <div className="grid md:grid-cols-3 gap-6 bg-white border-2 border-[#020309] rounded-md p-8 shadow-[8px_8px_0px_#020309]">
                            <div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Timeline</div>
                                <div className="font-['Space_Grotesk'] font-bold text-lg">{study.timeline}</div>
                            </div>
                            <div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Specialists</div>
                                <div className="font-['Space_Grotesk'] font-bold text-lg">{study.teamSize}</div>
                            </div>
                            <div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Role</div>
                                <div className="font-['Space_Grotesk'] font-bold text-lg">AI Strategy & Build</div>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial Block */}
                    <div className="mb-20 bg-[#020309] text-[#FAF3E3] rounded-3xl p-10 md:p-16 relative overflow-hidden">
                        <div className="text-8xl text-[#D2ECD0]/20 font-serif absolute -top-4 -left-2 select-none">&ldquo;</div>
                        <p className="font-['Space_Grotesk'] text-2xl md:text-[32px] leading-[1.4] mb-10 font-medium relative z-10">
                            {study.quote.split(study.highlightText)[0]}
                            <span className="bg-[#D2ECD0] text-[#020309] px-1">{study.highlightText}</span>
                            {study.quote.split(study.highlightText)[1]}
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full border-2 border-[#FAF3E3] bg-[#FAF3E3]/10 flex items-center justify-center font-bold">
                                {study.person[0]}
                            </div>
                            <div>
                                <div className="font-bold text-lg">{study.person}</div>
                                <div className="text-white/60 text-sm font-medium">{study.role} at {study.company}</div>
                            </div>
                        </div>
                    </div>

                    {/* Challenge & Solution Cards */}
                    <div className="grid md:grid-cols-2 gap-8 mb-20">
                        <div className="p-10 bg-[#F3C1C0] border-2 border-[#020309] rounded-md shadow-[8px_8px_0px_#020309]">
                            <h3 className="text-2xl font-bold font-['Space_Grotesk'] mb-6 flex items-center gap-3">
                                <span className="text-3xl">⚲</span> The Challenge
                            </h3>
                            <p className="text-lg leading-relaxed text-gray-800">
                                {study.challenge}
                            </p>
                        </div>
                        <div className="p-10 bg-[#D2ECD0] border-2 border-[#020309] rounded-md shadow-[8px_8px_0px_#020309]">
                            <h3 className="text-2xl font-bold font-['Space_Grotesk'] mb-6 flex items-center gap-3">
                                <span className="text-3xl">✓</span> Our Solution
                            </h3>
                            <p className="text-lg leading-relaxed text-gray-800">
                                {study.solution}
                            </p>
                        </div>
                    </div>

                    {/* Results Grid */}
                    <div className="mb-20">
                        <h2 className="text-3xl font-bold font-['Space_Grotesk'] mb-10">Quantifiable Impact</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {study.results.map((res, i) => (
                                <div key={i} className="bg-white border-2 border-[#020309] p-8 rounded-md shadow-[8px_8px_0px_#020309]">
                                    <div className="font-['Space_Grotesk'] text-5xl font-bold mb-2">{res.value}</div>
                                    <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{res.metric}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Overview */}
                    <div className="prose prose-lg max-w-none mb-20">
                        <h2 className="text-3xl font-bold font-['Space_Grotesk'] mb-6 text-black">Project Deep-Dive</h2>
                        <p className="text-xl leading-relaxed text-gray-700 font-medium">
                            {study.overview}
                        </p>
                    </div>

                    {/* Bottom CTA */}
                    <div className="bg-[#FDEEC4] border-2 border-[#020309] rounded-md p-12 text-center shadow-[12px_12px_0px_#020309]">
                        <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk'] mb-6">Want results like these?</h2>
                        <p className="text-lg text-gray-700 mb-10 max-w-[600px] mx-auto font-medium">
                            Every company has hidden AI potential. Our 30-minute strategy audit reveals where your biggest leverage is.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-[#020309] text-[#FAF3E3] border-2 border-[#020309] rounded-full font-['Space_Grotesk'] font-semibold shadow-[4px_4px_0px_#020309] translate-x-1 translate-y-1 hover:shadow-[8px_8px_0px_#020309] hover:translate-x-0 hover:translate-y-0 transition-all">
                                Book Your Free Strategy Call →
                            </button>
                            <Link href="/" className="px-8 py-4 bg-white border-2 border-[#020309] rounded-full font-['Space_Grotesk'] font-semibold shadow-[4px_4px_0px_#020309] translate-x-1 translate-y-1 hover:shadow-[8px_8px_0px_#020309] hover:translate-x-0 hover:translate-y-0 transition-all">
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-[#020309] text-[#FAF3E3] py-12 px-6 border-t-2 border-[#020309]">
                <div className="max-w-[1200px] mx-auto text-center">
                    <div className="flex items-center justify-center mb-6">
                        <img src="/assets/ovidius-logo.png" alt="Ovidius" className="h-8 w-8 object-contain" />
                        <span className="text-2xl font-bold font-['Space_Grotesk'] ml-2">Ovidius</span>
                    </div>
                    <p className="text-white/40 text-sm">© 2025 Ovidius. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
