import {Ingredient} from "@prisma/client";
import {mapSize} from "@/shared/const/shawarma";

export const getTextOfCartItemDetails = (
    size: number | null | undefined,
    ingredients: Ingredient[] | null | undefined
): string[] => {
    const details = [];
    if (size) {
        details.push(`Размер: ${mapSize[size as keyof typeof mapSize]}, Ингредиенты: `);
    }
    if (ingredients) {
        details.push(...ingredients.map(i => i.name + ' '));
    }
    return details
}