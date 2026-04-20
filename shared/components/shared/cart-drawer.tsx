'use client';

import React from "react";
import Image from "next/image";

import {
    Sheet, SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/shared/components/ui/sheet"
import Link from "next/link";
import {Button} from "@/shared/components/ui";
import {ArrowLeft, ArrowRight} from "lucide-react";
import {CartDrawerItem} from "@/shared/components/shared";
import {getTextOfCartItemDetails} from "@/shared/lib";
import {cn} from "@/shared/lib/utils";
import {useCartStore} from "@/shared/store";


export const CartDrawer: React.FC<React.PropsWithChildren> = ({children}) => {
    const cartState = useCartStore(
        state => state
    );
    React.useEffect(() => {
        cartState.fetchCartItems();
    }, [])
    const onClickCountButton = (id: number, quantity: number, type: "plus" | "minus") => {
        const newQuantity = type === 'plus' ? quantity + 1 : quantity - 1;
        cartState.updateItemQuantity(id, newQuantity);
    }

    const {totalAmount, items, removeCartItem} = cartState;
    const [redirecting, setRedirecting] = React.useState(false);
    return (
        <Sheet>
            <SheetTrigger asChild>{children}</SheetTrigger>
            <SheetContent className={"flex flex-col justify-between pb-0 bg-[#F4F1EE]"}>
                <div className={cn("flex flex-col h-full", !totalAmount && "justify-center")}>
                    {totalAmount > 0 && (
                        <SheetHeader>
                            <SheetTitle>Количество проодуктов в корзиине: <span
                                className={"font-bold"}>{items.length}</span></SheetTitle>
                        </SheetHeader>
                    )}

                    {!totalAmount && (
                        <div className={"flex flex-col items-center justify-center w-72 mx-auto"}>
                            <Image src="/assets/images/empty-box.png" alt="Empty" width={120} height={120}/>
                            <span className={"text-lg font-bold mt-4"}>Ваша корзина пуста</span>
                            <SheetClose>
                                <Button className={"w-full h-12 text-base"}>
                                    <ArrowLeft className={"w-5 mr-2"}/>
                                    Посмотреть товары
                                </Button>
                            </SheetClose>
                        </div>
                    )}

                    {totalAmount > 0 && (
                        <>
                            <div className={"mt-5 overflow-auto flex-1"}>

                                {
                                    items.map((item) => (
                                        <div key={item.id} className={"mb-2"}>
                                            <CartDrawerItem
                                                disabled={item.disabled}
                                                id={item.id}
                                                imageUrl={item.imageUrl}
                                                name={item.name}
                                                price={item.price}
                                                quantity={item.quantity}
                                                details={item.shawarmaSize != null ? getTextOfCartItemDetails(item.shawarmaSize as unknown as string, item.ingredients) : ''}
                                                onClickCountButton={type => onClickCountButton(item.id, item.quantity, type)}
                                                onClickRemove={() => removeCartItem(item.id)}
                                            />
                                        </div>
                                    ))
                                }


                            </div>

                            <SheetFooter className={"bg-white p-8"}>
                                <div>
                                    <div className={"flex mb-4"}>
                            <span className={"flex flex-1 text-lg text-neutral-500"}>
                                Итого
                                <div
                                    className={"flex-1 border-b border-dashed border-b-neutral-200 relative -top-1 mx-2"}/>
                            </span>
                                        <span className={"font-bold text-lg"}>{totalAmount} руб.</span>
                                    </div>
                                    <Link href={"/checkout"}>
                                        <Button
                                            type={"submit"}
                                            className={"w-full h-12 text-base"}
                                            loading={redirecting}
                                            onClick={() => setRedirecting(true)}
                                        >
                                            Оформить заказ
                                            <ArrowRight className={"w-5 ml-2"}/>
                                        </Button>
                                    </Link>
                                </div>
                            </SheetFooter>
                        </>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    )
}