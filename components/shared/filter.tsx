'use client'
import {cn} from '@/lib/utils';
import React from 'react';
import {Title} from "@/components/shared/title";
import {FilterCheckbox} from "@/components/shared/filter-checkbox";
import {Input} from "@/components/ui";
import {RangeSlider} from "@/components/shared/range-slider";
import {CheckBoxFiltersGroup} from "@/components/shared/checkbox-filters-group";
import {useFilterIngredients} from "@/hooks/useFilterIngredients";

interface Props {
    className?: string;
}

export const Filter: React.FC<React.PropsWithChildren<Props>> = ({className}) => {
    const { ingredients, loading, onAddId, selectedIds } = useFilterIngredients();
    const ingredientsItems = ingredients.map(item => ({
        text: item.name,
        value: item.id.toString(),
    }));
    return (
        <div className={cn('mx-auto max-w-7xl', className)}>
            <Title text={"Фильтрация"} size={'sm'} className={"mb-5 font-bold"}/>
            {/*Верхний чекбокс*/}
            <div className="flex flex-col gap-4">
                <FilterCheckbox name={'sas'} text={"Можно готовить"} value={"1"}/>
                <FilterCheckbox name={'sas2'} text={"Новинки"} value={"2"}/>
            </div>
            {/*Фильтр*/}
            <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
                <p className="font-bold mb-3">Цена от и до:</p>
                <div className="flex gap-3 mb-5">
                    <Input type="number" placeholder="0" min={0} max={2000} defaultValue={0}/>
                    <Input type="number" min={100} max={2000} defaultValue={500} placeholder="2000"/>
                </div>
                <RangeSlider min={0} max={2000} step={10} value={[0, 2000]}/>
            </div>
            <CheckBoxFiltersGroup
                title={" Ингридиенты"}
                className={"mt-5"}
                name="ingredients"
                limit={3}
                defaultItems={ingredientsItems}
                items={ingredientsItems}
                loading={loading}
                onClickCheckbox={onAddId}
                selectedIds={selectedIds}
            />
        </div>
    );
};
