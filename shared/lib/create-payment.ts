import axios from "axios";
import {PaymentData} from "@/@types/yookassa";

interface Props {
    description: string;
    orderId: number;
    amount: number;
}


export async function createPayment(details: Props) {
    const {data} = await axios.post<PaymentData>('https://api.yookassa.ru/v3/payments',
        {
            amount: {
                value: details.amount,
                currency: "RUB"
            },
            capture: true,
            description: details.description,
            metadata: {
                orderId: details.orderId
            },
            confirmation: {
                type: "redirect",
                return_url: process.env.PAYMENT_CALL_BACK
            }
        }, {
            auth: {
                username: process.env.PAYMENT_STORE_ID as string,
                password: process.env.PAYMENT_API as string
            },
            headers: {
                'Content-Type': 'application/json',
                'Idempotence-Key': Math.random().toString(36).slice(2),
            }
        })
    return data;
}