import React from "react";
import {cn} from "@/lib/utils";
import {ArrowUpDown} from "lucide-react";
import {Title} from "@/components/shared/title";
import {ProductCard} from "@/components/shared/product-card";

interface Props {
    title: string;
    items: any[];
    className?: string;
    listClassName?: string;
    categoryId: number;
}

export const ProductsGroupList: React.FC<Props> = ({
                                                       title,
                                                       items,
                                                       listClassName,
                                                       categoryId,
                                                       className
                                                   }) => {
    return (
        <div className={className}>
            <Title text={title} size={"lg"} className={"font-extrabold mb-5"}/>
            <div className={cn("grid grid-cols-3 gap-12.5", className)}>
                {items.map((item, i) => (
                    <ProductCard
                        key={item.id}
                        name={item.name}
                        imageUrl={item.imageUrl}
                        price={item.items[0].price}
                        id={item.id}                    />
                ))}
            </div>
        </div>
    )
}