import {Nunito} from "next/font/google";
import "./globals.css";
import {Metadata} from "next";
import {Providers} from "@/shared/components/shared/providers";

const nunito = Nunito({
    subsets: ['cyrillic'],
    variable: '--font-nunito',
    weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
    icons: "/logo1.png"
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <head>
            <link data-rh="true" rel="icon" href="/logo.png" />
        </head>
        <body className={nunito.className}>
        <Providers>{children}</Providers>
        </body>
        </html>
    );
}
