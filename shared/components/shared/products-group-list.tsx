'use client'

import React from "react";
import {cn} from "@/shared/lib/utils";
import {Title} from "@/shared/components/shared/title";
import {ProductCard} from "@/shared/components/shared/product-card";
import { useIntersection } from 'react-use';
import {useCategoryStore} from "@/shared/store/category";
import {ProductWithRelations} from "@/@types/prisma";

interface Props {
    title: string;
    items: ProductWithRelations[];
    className?: string;
    listClassName?: string;
    categoryId: number;
}

export const ProductsGroupList: React.FC<Props> = ({
                                                       title,
                                                       items,
                                                       categoryId,
                                                       listClassName,
                                                       className
                                                   }) => {
    const setActiveCategoryId = useCategoryStore((state) => state.setActiveId);
    const intersectionRef = React.useRef<HTMLDivElement>(null);
    const intersection = useIntersection(intersectionRef as React.RefObject<HTMLElement>, {
        threshold: 0.4,
        rootMargin: '-80px 0px -40% 0px',
    });
    React.useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveCategoryId(categoryId);
        }

    }, [categoryId, intersection?.isIntersecting, setActiveCategoryId, title]);

    return (
        <div className={cn("scroll-mt-20", className)}  id={title} ref={intersectionRef}>
            <Title text={title} size={"lg"} className={"font-extrabold mb-5"}/>
            <div className={cn("grid grid-cols-3 gap-12.5", listClassName)}>
                {items.map((item, i) => (
                    <ProductCard
                        key={item.id}
                        name={item.name}
                        imageUrl={item.imageUrl}
                        price={item.items[0].price}
                        id={item.id}
                        ingredients = {item.ingredients}
                    />
                ))}
            </div>
        </div>
    )
}