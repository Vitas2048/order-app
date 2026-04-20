import {useCartStore} from "@/shared/store";
import React from "react";

export const UseCart = () => {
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
    return {
        ...cartState,
        onClickCountButton
    };
}
