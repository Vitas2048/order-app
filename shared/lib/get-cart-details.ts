import {CartDTO} from "@/shared/services/dto/cart.dto";
import {calcCartItemTotal} from "@/shared/lib/calc-cart-item-total";

export type CartStateItem = {
    id: number;
    quantity: number;
    name: string;
    imageUrl: string;
    price: number;
    disabled?: boolean;
    shawarmaSize?: number | null;
    ingredients: Array<{ name: string; price: number }>;
};

interface ReturnProps {
    items: CartStateItem[];
    totalAmount: number;
}

export const getCartDetails = (data: CartDTO): ReturnProps => {
    const items = data.items.map((item) => ({
        id: item.id,
        quantity: item.quantity,
        name: item.productItem.product.name,
        imageUrl: item.productItem.product.imageUrl,
        price: calcCartItemTotal(item),
        shawarmaSize: item.productItem.size,
        disabled: false,
        ingredients: item.ingredients.map((i) => ({
            name: i.name,
            price: i.price
        }))
    })) as CartStateItem[]
    return {
        items,
        totalAmount: data.totalAmount,
    }
}