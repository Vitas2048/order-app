import {useRouter, useSearchParams} from "next/navigation";
import React from "react";
import {useSet} from "react-use";

interface PriceProps {
    priceFrom?: number;
    priceTo?: number;
}

interface QueryFilters extends PriceProps {
    sizes: string;
    ingredients: string;
}

export interface Filters {
    sizes: Set<string>;
    ingredients: Set<string>;
    prices: PriceProps;
}

interface ReturnProps extends Filters {
    setPrices: (name: keyof PriceProps, value: number) => void,
    setSizes: (value: string) => void,
    setSelectedIngredients: (value: string) => void
}

export const useFilter = (): ReturnProps => {
    const searchParams = useSearchParams();
    const router = useRouter();

    // фильтр ингредиентов
    const [selectedIngredients, {toggle: toogleIngredients}] = useSet(
        new Set<string>(searchParams.get('ingredients')?.split(',')));
    // фильтр размеров
    const [sizes, {toggle: toggleSizes}] = useSet(new Set<string>(searchParams.get('sizes')
        ? searchParams.get('sizes')?.split(',') : []));
    // фильтр цены
    const [prices, setPrices] = React.useState<PriceProps>({
        priceFrom: Number(searchParams.get('priceFrom')) || 0,
        priceTo: Number(searchParams.get('priceTo')) || 2000
    });

    const updatePrice = (name: keyof PriceProps, value: number) => {
     setPrices((prev) => ({
         ...prev,
         [name]: value
     }));
    };

    return {
        sizes,
        ingredients: selectedIngredients,
        prices,
        setPrices: updatePrice,
        setSizes: toggleSizes,
        setSelectedIngredients: toogleIngredients
    }
}