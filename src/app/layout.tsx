import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Enterprise AI Consulting & Implementation | Ovidius",
    description:
        "Ovidius's 8-phase AI audit and implementation methodology helps B2B companies deploy production-ready AI systems. Consulting, implementation, and training — one team.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
