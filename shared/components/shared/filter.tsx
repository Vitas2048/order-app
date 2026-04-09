'use client'
import {cn} from '@/shared/lib/utils';
import React from 'react';
import {Title, CheckBoxFiltersGroup, RangeSlider} from "@/shared/components/shared/index";
import {Input} from "@/shared/components/ui";
import {useIngredients, useFilter, useQueryFilters} from "@/shared/hooks";


interface Props {
    className?: string;
}

export const Filter: React.FC<React.PropsWithChildren<Props>> = ({className}) => {
    const {ingredients, loading} = useIngredients();
    const filters = useFilter();
    useQueryFilters(filters);

    const ingredientsItems = ingredients.map(item => ({
        text: item.name,
        value: item.id.toString(),
    }));
    const updatePrices = (prices: number[]) => {
        filters.setPrices('priceFrom', prices[0]);
        filters.setPrices('priceTo', prices[1]);
    };

    return (
        <div className={cn('mx-auto max-w-7xl', className)}>
            <Title text={"Фильтрация"} size={'sm'} className={"mb-5 font-bold"}/>
            {/*Верхний чекбокс*/}
            <CheckBoxFiltersGroup
                title={'Размер'}
                className={"mb-5"}
                name="sizes"
                selected={filters.sizes}
                items={[
                    {text: 'M', value: '0'},
                    {text: 'L', value: '1'},
                    {text: 'XL', value: '2'}
                ]}
                loading={loading}
                onClickCheckbox={filters.setSizes}
            />
            {/*Фильтр*/}
            <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
                <p className="font-bold mb-3">Цена от и до:</p>
                <div className="flex gap-3 mb-5">
                    <Input type="number" placeholder="0" min={0} max={2000} value={String(filters.prices.priceFrom)}
                           onChange={(e) => filters.setPrices('priceFrom', Number(e.target.value))}/>
                    <Input type="number" min={100} max={2000} placeholder="2000"
                           value={String(filters.prices.priceTo)}
                           onChange={(e) => filters.setPrices('priceTo', Number(e.target.value))}
                    />
                </div>
                <RangeSlider min={0} max={2000} step={10}
                             value={[filters.prices.priceFrom || 0, filters.prices.priceTo || 2000]}
                             onValueChange={updatePrices}
                />
            </div>
            <CheckBoxFiltersGroup
                title={" Ингридиенты"}
                className={"mt-5"}
                name="ingredients"
                limit={3}
                defaultItems={ingredientsItems}
                items={ingredientsItems}
                loading={loading}
                onClickCheckbox={filters.setSelectedIngredients}
                selected={filters.ingredients}
            />
        </div>
    );
};
