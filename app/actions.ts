'use server';

import {CheckoutFormValues} from "@/shared/const/checkout-forms-schema";
import {prisma} from "@/prisma/prisma-client";
import {OrderStatus} from "@prisma/client";
import {cookies} from "next/headers";
import {createPayment, sendEmail} from "@/shared/lib";
import {PayOrderTemplate} from "@/shared/components/shared";
import React from "react";

export async function createOrder(data: CheckoutFormValues) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('cartToken')?.value;
        if (!token) {
            throw new Error('Cart token not found');
        }
        // Поиск корзины по токену
        const cart = await prisma.cart.findFirst({
            include: {
                user: true,
                items: {
                    include: {
                        ingredients: true,
                        productItem: {
                            include: {
                                product: true,
                            },
                        },
                    },
                },
            },
            where: {
                token,
            },
        });

        if (!cart) {
            throw new Error('Cart not found');
        }
        if (cart?.totalAmount === 0) {
            throw new Error('Cart is empty');
        }

        // Создание заказа
        const order = await prisma.order.create({
            data: {
                token,
                fullName: data.firstName + ' ' + data.lastName,
                email: data.email,
                phone: data.phone,
                address: data.address,
                comment: data.comment,
                status: OrderStatus.PENDING,
                items: JSON.stringify(cart.items),
                totalAmount: cart.totalAmount
            }
        });
        // Обновление корзины
        await prisma.cart.update({
            where: {
                id: cart.id
            },
            data: {
                totalAmount: 0,
            }
        });
        // Удаление элементов корзины
        await prisma.cartItem.deleteMany({
            where: {
                cartId: cart.id
            }
        });

        //Создание платежа
        const paymentData = await createPayment({
            orderId: order.id,
            amount: order.totalAmount,
            description: 'Order Service | Оплата заказа #' + order.id
        });

        if (!paymentData) {
            throw new Error('Payment not created');
        }

        //Обновление заказа с оплатой
        await prisma.order.update({
            where: {
                id: order.id
            },
            data: {
                paymentId: paymentData.id
            }
        })

        // Ссылка на оплату
        const paymentUrl = paymentData.confirmation.confirmation_url;

        await sendEmail(data.email, 'Order Service | Оплата заказа #' + order.id, React.createElement(PayOrderTemplate, {
                orderId: order.id,
                totalAmount: order.totalAmount,
                paymentUrl
            })
        );
        return paymentUrl;
    } catch (error) {
        console.log('[CREATEORDER] Server Error' + error);
    }
}