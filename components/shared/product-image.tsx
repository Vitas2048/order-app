import {cn} from '@/lib/utils';
import React from 'react';

interface Props {
    size: number;
    imageUrl: string;
    className?: string;
}

export const ProductImage: React.FC<Props> = ({className, imageUrl, size}) => {
    return <div className={cn("flex items-center justify-center flex-1 relative w-full", className)}>
        <img src={imageUrl}
             alt="Product"
             className={cn('relative left-2 top-2 transition-all z-10 duration-300', className, {
                 'w-75 h-75': size === 0,
                 'w-50 h-50': size === 1,
                 'w-25 h-25': size === 2,
             })}
        />

        <div className={"absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed" +
            "border-2 rounded-full border-gray-200 w-112.5 h-112.5"}/>
        <div className={"absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed" +
            "border-2 rounded-full border-gray-100 w-92.5 h-92.5"}/>
    </div>;
};
