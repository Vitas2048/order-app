'use client'

import React from "react";
import {cn} from "@/lib/utils";
import {useCategoryStore} from "@/store/category";

interface Props {
    className?: string;
}

const cats = [
    { id: 1, name: 'Шаурма' },
    { id: 2, name: 'Комбо' },
    { id: 3, name: 'Закуски' },
    { id: 4, name: 'Напитки' },
    { id: 5, name: 'Десерты' },
    { id: 6, name: 'Супы' }
];

export const Category: React.FC<Props> =  ({ className }) => {
    const categoryActiveId =  useCategoryStore(state => state.activeId);
    return (
        <div className={cn('inline-flex bg-gray-50 p-1  rounded-2xl', className)}>
            {
                cats.map(({name, id}, index) => (
                    <a className={cn(
                        "flex items-center  font-bold h-11 rounded-2xl px-5",
                        categoryActiveId  === id && 'bg-white  shadow-md shadow-gray-200 text-primary'
                    )}
                       href={`/#${name}`}
                       key={index}>
                        <button>
                            {name}
                        </button>
                    </a>
                ))
            }
        </div>
    )
}