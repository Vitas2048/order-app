'use client';

import React from "react";

import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/shared/components/ui/sheet"
import Link from "next/link";
import {Button} from "@/shared/components/ui";
import {ArrowRight} from "lucide-react";
import {CartDrawerItem} from "@/shared/components/shared";
import {getTextOfCartItemDetails} from "@/shared/lib";
import {useCartStore} from "@/shared/store";
import {useShallow} from "zustand/react/shallow";

interface Props {
    className?: string;
}

export const CartDrawer: React.FC<React.PropsWithChildren<Props>> = ({className, children}) => {
    const [totalAmount, fetchCartItems, items, updateItemQuantity, removeCartItem] = useCartStore(
        useShallow(state => [state.totalAmount, state.fetchCartItems, state.items, state.updateItemQuantity, state.removeCartItem])
    );
    React.useEffect(() => {
        fetchCartItems();
    }, [])
    const onClickCountButton = (id: number, quantity: number, type: "plus" | "minus") => {
        const newQuantity = type === 'plus' ? quantity + 1 : quantity - 1;
        updateItemQuantity(id, newQuantity);
    }

    return (
        <Sheet>
            <SheetTrigger asChild>{children}</SheetTrigger>
            <SheetContent className={"flex flex-col justify-between pb-0 bg-[#F4F1EE]"}>
                <SheetHeader>
                    <SheetTitle>Количество проодуктов в корзиине:  <span className={"font-bold"}>{items.length}</span></SheetTitle>
                </SheetHeader>
                <div className={"mt-5 overflow-auto flex-1"}>
                    <div className={"mb-2"}>
                        {
                            items.map((item) => (
                                <CartDrawerItem
                                    key={item.id}
                                    id={item.id}
                                    imageUrl={item.imageUrl}
                                    name={item.name}
                                    price={item.price}
                                    quantity={item.quantity}
                                    details={item.shawarmaSize != null ? getTextOfCartItemDetails(item.shawarmaSize as unknown as string, item.ingredients) : ''}
                                    onClickCountButton={type => onClickCountButton(item.id, item.quantity, type)}
                                    onClickRemove={() => removeCartItem(item.id)}
                                />
                            ))
                        }

                    </div>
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
                        <Link href={"/cart"}>
                            <Button
                                type={"submit"}
                                className={"w-full h-12 text-base"}>
                                Оформить заказ
                                <ArrowRight className={"w-5 ml-2"}/>
                            </Button>
                        </Link>
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}