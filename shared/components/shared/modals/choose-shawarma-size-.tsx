import {cn} from '@/shared/lib/utils';
import React from 'react';
import {Button} from "@/shared/components/ui";
import {GroupVariants, Ingredients, Title, ProductImage} from "@/shared/components/shared";
import {ShawarmaSize, shawarmaSizes, CHOOSE_SHAWARMA_SIZE} from "@/shared/const/shawarma";
import {Ingredient, ProductItem} from "@prisma/client";
import {useSet} from "react-use";
import {calcPrice} from "@/shared/lib";

interface Props {
    imageUrl: string;
    name: string;
    className?: string;
    ingredients: Ingredient[];
    items: ProductItem[];
    loading?: boolean;
    onSubmit: (itemId: number, ingredients: number[]) => void;
}

export const ChooseShawarmaSize: React.FC<Props> = ({
                                                        imageUrl,
                                                        name,
                                                        className,
                                                        ingredients,
                                                        loading,
                                                        items,
                                                        onSubmit
                                                    }) => {

    const [size, setSize] = React.useState<ShawarmaSize>(0);
    const [selectedIngredients, {toggle: addIngredient}] = useSet(new Set<number>([]))
    const handleClickAdd = () => {
        onSubmit(items.filter(item => item.size === size)[0].id,
            Array.from(selectedIngredients));
    };

    const totalPrice = calcPrice(size, selectedIngredients, items, ingredients)

    return (
        <div className={cn(className, "flex flex-1")}>
            <ProductImage size={size} imageUrl={imageUrl} className={"w-[350px] h-[350px] self-center"}/>
            <div className={'w-[450px] bg-[#F7F6F5] p-4'}>
                <Title text={name} size={"md"} className={"font-extrabold mb-1 "}/>
                <p className={"text-gray-400"}>{CHOOSE_SHAWARMA_SIZE}</p>
                <GroupVariants items={shawarmaSizes} value={String(size)}
                               onClick={value => setSize(Number(value) as ShawarmaSize)}
                               className={"gap-5 mt-5"}
                />
                <div className={"bg-gray-50 p-5 rounded-md h-[420px] w-[420px] overflow-auto scrollbar mt-5"}>
                    <div className={"grid grid-cols-3 gap-4"}>
                        {
                            ingredients.map((ingredient) => (
                                <Ingredients
                                    key={ingredient.id}
                                    imageUrl={ingredient.imageUrl}
                                    name={ingredient.name}
                                    price={ingredient.price}
                                    active={selectedIngredients.has(ingredient.id)}
                                    onClick={() => addIngredient(ingredient.id)}
                                />
                            ))
                        }
                    </div>
                </div>
                <Button
                    loading={loading}
                    onClick={handleClickAdd}
                    className={"h-[55px] px-10 text-base rounded-[18px] mt-15 w-full max-w-[350px] mx-auto block"}> Добавить
                    в корзину
                    за {totalPrice} рублей
                </Button>
            </div>
        </div>
    );
};
