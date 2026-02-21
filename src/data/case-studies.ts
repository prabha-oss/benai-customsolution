export interface CaseStudy {
    slug: string;
    company: string;
    person: string;
    role: string;
    quote: string;
    highlightText: string;
    highlightColor: string;
    challenge: string;
    solution: string;
    headline: string;
    industry: string;
    timeline: string;
    teamSize: string;
    results: { metric: string; value: string }[];
    overview: string;
    bgSecondary: string;
}

export const caseStudies: CaseStudy[] = [
    {
        slug: "gokickflip",
        company: "GOKICKFLIP",
        person: "Renaud",
        role: "Founder & CEO",
        quote: "From day one, the Ovidius team moved fast. Together, we built something truly cutting-edge that will be a major unlock for our business.",
        highlightText: "truly cutting-edge",
        highlightColor: "#D2ECD0",
        challenge: "GoKickflip needed to scale content production from 4 articles/month without adding headcount. Manual process was too slow and expensive ($700/article).",
        solution: "We built a fully automated, multi-agent content pipeline running on n8n. The 3-stage system turns a keyword into a publish-ready article in 29 minutes.",
        headline: "Cost down 98%",
        industry: "E-commerce Solutions",
        timeline: "4 Weeks",
        teamSize: "3 Specialists",
        results: [
            { metric: "Production Speed", value: "15x Faster" },
            { metric: "Cost per Article", value: "$14 (from $700)" },
            { metric: "Output Volume", value: "60+ Articles/mo" }
        ],
        overview: "GOKICKFLIP is a leading platform for customizable products. As they scaled, their organic growth was bottlenecked by the high cost and slow turnaround of specialized content. We implemented an Agentic AI workflow that doesn't just write text, but performs research, checks brand alignment, and formats content for their CMS — reducing human intervention by 95%.",
        bgSecondary: "#F2EBD9"
    },
    {
        slug: "ies-limited",
        company: "IES LIMITED",
        person: "Sarah J.",
        role: "VP of Marketing",
        quote: "The accuracy of the multi-brand content engine is beyond expectation. It handles regulatory compliance better than our manual reviews.",
        highlightText: "beyond expectation",
        highlightColor: "#FDEEC4",
        challenge: "Managing consistent brand voice and compliance across 4 sub-brands in 3 different regulatory regions was creating a massive bottleneck.",
        solution: "Custom fine-tuned LLM router that detects brand context and applies specific compliance guardrails before generating any output.",
        headline: "12x Output",
        industry: "Industrial Engineering",
        timeline: "6 Weeks",
        teamSize: "4 Specialists",
        results: [
            { metric: "Compliance Accuracy", value: "99.9%" },
            { metric: "Review Time", value: "-85%" },
            { metric: "Regional Variants", value: "3 Markets" }
        ],
        overview: "IES Limited operates across diverse international markets with strict regulatory requirements. The burden of manual content compliance review was slowing down their time-to-market. Our solution featured a specialized 'Compliance Agent' layer that audits every generated asset against regional legal requirements in real-time, ensuring 100% brand consistency and legal safety across all channels.",
        bgSecondary: "#F2EBD9"
    }
];
