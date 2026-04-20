import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/prisma/prisma-client";
import crypto from "crypto";
import {findOrCreateCart} from "@/shared/lib/find-or-create-cart";
import {CreateCartItemValues} from "@/shared/services/dto/cart.dto";
import {updateCartTotalAmount} from "@/shared/lib/update-cart-total-amount";

export async function GET(req: NextRequest) {
    try {
        const token = req.cookies.get("cartToken")?.value;

        if (!token) {
            return NextResponse.json({totalAmount: 0, items: []});
        }
        const userCart = await prisma.cart.findFirst({
            where: {
                token
            },
            include: {
                items: {
                    orderBy: {
                        createdAt: "desc"
                    },
                    include: {
                        productItem: {
                            include: {
                                product: true
                            },
                        },
                        ingredients: true,
                    }
                }
            }
        })
        return NextResponse.json(userCart);
    } catch (e) {
        console.log("[CART_GET] Server error", e);
        return NextResponse.json({error: "Не удалось найти данные"}, {status: 500});
    }

}

export async function POST(req: NextRequest) {
    try {
        let token = req.cookies.get("cartToken")?.value;
        if (!token) {
            token = crypto.randomUUID();
        }
        const data = (await req.json()) as CreateCartItemValues;
        const userCart = await findOrCreateCart(token);
        const findCartItem = await prisma.cartItem.findFirst({
            where: {
                cartId: userCart.id,
                productItemId: data.productItemId,
                ingredients: {
                    every: {id: {in: data.ingredients}}
                }
            },

        })
        //Если товар уже есть в корзине - делаем + 1
        if (findCartItem) {
            await prisma.cartItem.update({
                where: {
                    id: findCartItem.id
                },
                data: {
                    quantity: findCartItem.quantity + 1
                }
            });
        } else {
            //Если товара нет в корзине - добавляем
            await prisma.cartItem.create({
                data: {
                    cartId: userCart.id,
                    productItemId: data.productItemId,
                    quantity: 1,
                    ingredients: {connect: data.ingredients?.map(id => ({id}))}
                }
            });
        }

        const response = NextResponse.json(await updateCartTotalAmount(token));
        response.cookies.set('cartToken', token);
        return response
    } catch (e) {
        console.log("[CART_POST] Server error", e);
        return NextResponse.json({error: "Не удалось обработать данные"}, {status: 500});
    }
}