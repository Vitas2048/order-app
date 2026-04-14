import {CartItemDTO} from "@/shared/services/dto/cart.dto";

export const calcCartItemTotal = (item: CartItemDTO) => {
    const ingredientPrice = item.ingredients.reduce((acc, ingredient) => acc + ingredient.price, 0);

    return (ingredientPrice + item.productItem.price) * item.quantity;
}