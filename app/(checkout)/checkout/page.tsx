import {Suspense} from "react";
import CheckoutPageClient from "./checkout-page-client";

export default function CheckoutPage() {
    return (
        <Suspense>
            <CheckoutPageClient />
        </Suspense>
    );
}
