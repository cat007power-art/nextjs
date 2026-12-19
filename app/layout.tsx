import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Next.js Homeworks",
    description: "My Next.js homework assignments",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="uk">
        <body>{children}</body>
        </html>
    );
}