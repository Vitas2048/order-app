import {Nunito} from "next/font/google";
import "./globals.css";
import {Metadata} from "next";
import {Toaster} from "react-hot-toast";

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
        <body className={nunito.className}>{children}
        <Toaster/>
        </body>
        </html>
    );
}
