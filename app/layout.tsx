import type {Metadata} from "next";
import {Nunito} from "next/font/google";
import "./globals.css";
import {Header} from "@/components/shared/header";

const nunito = Nunito({
    subsets: ['cyrillic'],
    variable: '--font-nunito',
    weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
    title: "Order Service | Main",
    description: "Fullstack Service",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${nunito.variable} h-full antialiased`}
        >
        <body className={`${nunito.className} min-h-full flex flex-col`}>
        <Header/>
        <main  className={'min-h-screen'}>
            {children}
        </main>
        </body>
        </html>
    );
}
