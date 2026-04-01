import {cn} from '@/lib/utils';
import React from 'react';
import {Title} from "@/components/shared/title";
import {FilterCheckbox} from "@/components/shared/filter-checkbox";
import {Input} from "@/components/ui";
import {RangeSlider} from "@/components/shared/range-slider";
import {CheckBoxFiltersGroup} from "@/components/shared/checkbox-filters-group";

interface Props {
    className?: string;
}

export const Filter: React.FC<React.PropsWithChildren<Props>> = ({className}) => {

    return (
        <div className={cn('mx-auto max-w-7xl', className)}>
            <Title text={"Фильтрация"} size={'sm'} className={"mb-5 font-bold"}/>
            {/*Верхний чекбокс*/}
            <div className="flex flex-col gap-4">
                <FilterCheckbox text={"Можно готовить"} value={"1"}/>
                <FilterCheckbox text={"Новинки"} value={"2"}/>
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
                limit={6}
                defaultItems={[{
                    text: 'Сырный соус',
                    value: '1',
                },
                    {
                        text: 'Моццарелла',
                        value: '2',
                    },
                    {
                        text: 'Чеснок',
                        value: '3',
                    },
                    {
                        text: 'Солённые огурчики',
                        value: '4',
                    },
                    {
                        text: 'Красный лук',
                        value: '5',
                    },
                    {
                        text: 'Томаты',
                        value: '6',
                    },]}
                items={[{
                    text: 'Сырный соус',
                    value: '1',
                },
                    {
                        text: 'Моццарелла',
                        value: '2',
                    },
                    {
                        text: 'Чеснок',
                        value: '3',
                    },
                    {
                        text: 'Солённые огурчики',
                        value: '4',
                    },
                    {
                        text: 'Красный лук',
                        value: '5',
                    },
                    {
                        text: 'Томаты',
                        value: '6',
                    },
                    {
                        text: 'Чеснок',
                        value: '3',
                    },]}
            />
        </div>
    );
};
