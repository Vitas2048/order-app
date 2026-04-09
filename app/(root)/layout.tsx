import type {Metadata} from "next";
import {Header} from "@/shared/components/shared/header";

export const metadata: Metadata = {
    title: "Order Service | Main",
    description: "Fullstack Service",
};

export default function RootLayout({
                                       children,
                                       modal
                                   }: Readonly<{
    children: React.ReactNode;
    modal: React.ReactNode;
}>) {
    return (
        <main className={'min-h-screen'}>
            <Header/>
            {children}
            {modal}
        </main>
    );
}
