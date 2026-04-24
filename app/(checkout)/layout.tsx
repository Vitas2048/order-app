import type {Metadata} from "next";
import Header from "@/shared/components/shared/header";
import {Container} from "@/shared/components/shared";
import {Suspense} from "react";

export const metadata: Metadata = {
    title: "Order Service | CART",
    description: "Checkout page",
};

export default function CheckoutLayout({children}: {children: React.ReactNode}) {
    return (
        <main className={'min-h-screen bg-[#F7F6F5]'}>
            <Container>
                <Suspense>
                    <Header hasSearch={false} hasCart={false} className={"border-b-gray-200"}/>
                </Suspense>
                <Suspense>{children}</Suspense>
            </Container>

        </main>
    );
}
