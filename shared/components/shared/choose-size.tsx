import {cn} from '@/shared/lib/utils';
import React from 'react';
import {Title} from "@/shared/components/shared/title";
import {Button} from "@/shared/components/ui";

interface Props {
    imageUrl: string;
    name: string;
    price: number
    className?: string;
    loading?: boolean;
    onSubmit?: VoidFunction;
}

export const ChooseSize: React.FC<Props> = ({
                                                imageUrl,
                                                name,
                                                price,
                                                className,
                                                loading,
                                                onSubmit
                                            }) => {
    return (
        <div className={cn(className, "flex flex-1")}>
            <div className={"flex items-center justify-center flex-1 relative w-full"}>
                <img
                    src={imageUrl}
                    alt={name}
                    className={"relative left-2 top-2 transition-all z-10 duration-300 w-[350px] h-[350px]"}
                />
            </div>
            <div className={'w-[490px] bg-[#F7F6F5] p-7'}>
                <Title text={name} size={"md"} className={"font-extrabold mb-1"}/>
                <Button loading={loading} onClick={() => onSubmit?.()} className={"h-[55px] px-10 text-base rounded-[18px] mt-10"}> Добавить в корзину
                    за {price} рублей </Button>
            </div>
        </div>
    );
};
