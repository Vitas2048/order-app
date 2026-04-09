import {cn} from '@/shared/lib/utils';
import React from 'react';

interface Props {
    size: 0 | 1 | 2;
    imageUrl: string;
    className?: string;
}

export const ProductImage: React.FC<Props> = ({className, imageUrl, size}) => {
    return <div className={cn("flex items-center justify-center flex-1 relative w-full", className)}>
        <img src={imageUrl}
             alt="Product"
             className={cn('relative left-2 top-2 transition-all z-10 duration-300', className, {
                 'w-[300px] h-[300px]': size === 2,
                 'w-[200px] h-[200px]': size === 1,
                 'w-[100px] h-[100px]': size === 0,
             })}
        />
    </div>;
};
