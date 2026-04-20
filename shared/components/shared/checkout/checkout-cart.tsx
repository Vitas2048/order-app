import React from "react";
import {WhiteBlock} from "@/shared/components/shared";
import {CheckoutItem} from "@/shared/components/shared/checkout-item";
import {CartStateItem, getTextOfCartItemDetails} from "@/shared/lib";
import {Skeleton} from "@/shared/components";

interface Props {
    className?: string;
    items: CartStateItem[];
    onClickCountButton: (id: number, quantity: number, type: 'plus' | 'minus') => void;
    removeCartItem: (id: number) => void;
    loading?: boolean;
}


export const CheckoutCart: React.FC<Props> = ({className, items, onClickCountButton, removeCartItem, loading}) => {


    return (
        <WhiteBlock title={"1. Корзина"} className={""}>
            <div className={"flex flex-col gap-5"}>
                {
                    loading ? [...Array(4)].map((_, index) => <Skeleton key={index} className="h-11 w-48"/>) :
                        items.map((item) => (
                            <div className={"mb-2"} key={item.id}>
                                <CheckoutItem
                                    id={item.id}
                                    imageUrl={item.imageUrl}
                                    details={item.shawarmaSize != null ? getTextOfCartItemDetails(item.shawarmaSize as unknown as string, item.ingredients) : ''}
                                    name={item.name}
                                    price={item.price}
                                    quantity={item.quantity}
                                    onClickCountButton={type => onClickCountButton(item.id, item.quantity, type)}
                                    onClickRemove={() => removeCartItem(item.id)}
                                    disabled={item.disabled}
                                />
                            </div>
                        ))
                }

            </div>

        </WhiteBlock>
    );
};