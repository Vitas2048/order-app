import React from "react";
import {cn} from "@/shared/lib/utils";

import * as CartItem from "./cart-item-details"
import {CartItemProps} from "@/shared/components/shared/cart-item-details/cart-item-details.types";
import {CountButton} from "./cart-item-details";
import {Trash2Icon} from "lucide-react";

interface Props extends CartItemProps {
    onClickCountButton?: (type: "plus" | "minus") => void;
    onClickRemove?: () => void;
    className?: string;
}

export const CartDrawerItem: React.FC<Props> = ({
                                               onClickRemove,
                                               imageUrl,
                                               name,
                                               price,
                                               quantity,
                                               details,
                                               disabled,
                                               onClickCountButton,
                                               className
                                           }) => {
    return (
        <div className={cn('flex bg-white p-5 gap-6', {"opacity-50 pointer-events-none":disabled},
            className)}>
            <CartItem.Image src={imageUrl}/>
            <div className={"flex-1"}>
                <CartItem.Info details={details} name={name}/>
                <hr className={"my-3"}/>
                <div className={"flex items-center justify-between"}>
                    <CountButton onClick={onClickCountButton} value={quantity}/>
                    <div className={"flex items-center gap-3"}>
                        <CartItem.Price value={price}/>
                        <Trash2Icon className={"text-gray-400 cursor-pointer hover:text-gray-600"}
                                    size={16} onClick={onClickRemove}>Удалить</Trash2Icon>
                    </div>
                </div>
            </div>
        </div>
    )
}