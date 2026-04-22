import {NextRequest, NextResponse} from "next/server";
import {PaymentCallbackData} from "@/@types/yookassa";
import {prisma} from "@/prisma/prisma-client";
import {OrderStatus} from "@prisma/client";
import {CartItemDTO} from "@/shared/services/dto/cart.dto";
import {sendEmail} from "@/shared/lib";
import {SuccessOrder} from "@/shared/components/shared/email-temp/success-order";
import React from "react";

export async function POST(request: NextRequest) {
    try {
        const body = (await request.json()) as PaymentCallbackData;
        const order = await prisma.order.findFirst({
            where: {
                id: Number(body.object.metadata.order_id),
            }
        });
        if (!order) {
           return NextResponse.json({error: 'Order not found'}, {status: 404});
        }
        const isSucceed = body.object.status === 'succeeded';

        await prisma.order.update({
            where: {
                id: order.id
            },
            data: {
                status: isSucceed ? OrderStatus.COMPLETED : OrderStatus.CANCELLED,
            }
        });
        const items = JSON.parse(order?.items as string) as CartItemDTO[];

        if(isSucceed) {
            await sendEmail(order.email,
                'Order Service | Заказ # оформлен' + order.id,
                React.createElement(SuccessOrder, {
                    orderId: order.id,
                    items
                }));
        }


    } catch (error) {
        console.log('[CHECKOUTCALLBACK] Server Error' + error);
        return NextResponse.json({error: 'Internal Server Error'}, {status: 500});
    }
}