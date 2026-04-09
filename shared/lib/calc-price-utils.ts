import {Ingredient, ProductItem} from "@prisma/client";

/**
 * Функция для подсчета цены шаурмы
 * @param size - размер шаурмы
 * @param selectedIngredients - выделенные ингредиенты
 * @param items - список вариаций
 * @param ingredients - список ингредиентов
 *
 * @returns number - общая стоимость
 */
export const calcPrice = (size: number, selectedIngredients: Set<number>, items: ProductItem[], ingredients: Ingredient[]) => {
    const shawaPrice = items.find((item) => item.size === size)!.price;
    const ingredientsPrice = ingredients.filter(
        (ingredient) => selectedIngredients.has(ingredient.id)
    ).reduce((acc, ingredient) => acc + ingredient.price, 0);

    return shawaPrice + ingredientsPrice;
}