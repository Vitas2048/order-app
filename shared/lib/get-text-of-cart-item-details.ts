import {mapSize, ShawarmaSize} from "@/shared/const/shawarma";
import {CartStateItem} from "@/shared/lib";

export const getTextOfCartItemDetails = (
    size: string,
    ingredients: CartStateItem['ingredients']
): string => {
    const details = [];
    if (size != null) {
        details.push(`Размер: ${mapSize[size as unknown as ShawarmaSize]}`);
    }
    if (ingredients) {
        details.push(...ingredients.map(i => i.name + ' '));
    }
    return details.join(', ');
}