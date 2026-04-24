
import {prisma} from "@/prisma/prisma-client";
import {updateCartTotalAmount} from "@/shared/lib/update-cart-total-amount";
import {NextRequest, NextResponse} from "next/server";

export async function PATCH(req: NextRequest, {params}: {params: Promise<{id: string}>}) {
    try {

        const {id: idStr} = await params;
        const id = Number(idStr);
        const data  = (await req.json()) as {quantity: number};
        const token = req.cookies.get("cartToken")?.value;
        if (!token) {
            return NextResponse.json({error: "Токен не найден"}, {status: 401});
        }

        const cartItem = await prisma.cartItem.findFirst({
            where: {
                id
            }
        })
        if (!cartItem) {
            return NextResponse.json({error: "Товар не найден"}, {status: 404});
        }
        await prisma.cartItem.update({
            where: {
                id,
            },
            data: {
                quantity: data.quantity
            }
        });

        const updatedUserCart = await updateCartTotalAmount(token);

        return NextResponse.json(updatedUserCart);
    } catch (e) {
        console.log("[CART_PATCH] Server Error", e);
        return NextResponse.json({error: "Ошибка с данными в корзине"}, {status: 500});
    }
}
export async function DELETE(req: NextRequest, {params}: {params: Promise<{id: string}>}) {
    try {
        const {id: idStr} = await params;
        const id = Number(idStr);
        const token = req.cookies.get('cartToken')?.value;

        if (!token) {
            return NextResponse.json({error: "Токен не найден"}, {status: 401});
        }
        const cartItem = await prisma.cartItem.findFirst({
            where: {
                id
            }
        });
        if (!cartItem) {
            return NextResponse.json({error: "Товар в корзине не найден"}, {status: 404});
        }
        await prisma.cartItem.delete({
            where: {
                id
            }
        });
        const updatedUserCart = await updateCartTotalAmount(token);
        return NextResponse.json(updatedUserCart);

    } catch (e) {
        console.log("[CART_DELETE] Server error", e);
        return NextResponse.json({error: "Не удалось очистить корзину"}, {status: 500});
    }
}