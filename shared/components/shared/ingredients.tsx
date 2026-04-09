import React from "react";
import {cn} from "@/shared/lib/utils";
import {CircleCheck} from "lucide-react";

interface Props {
    imageUrl: string;
    name: string;
    price: number;
    active?: boolean;
    onClick: VoidFunction;
    className?: string;
}

export const Ingredients: React.FC<Props> =  ({ imageUrl, name, price, active, onClick, className }) => {
    return (
        <div className={cn('flex items-center flex-col p-1 ' +
            'rounded-md w-32 text-center relative cursor-pointer shadow-md bg-white',
            {"border border-primary": active},
            className)}
        onClick={onClick}>

            <div className={"w-[120px] h-[120px] relative mb-1 flex-1 flex items-center justify-center"}>
                <img
                    src={imageUrl}
                    className={"object-cover rounded-md"}
                    alt={name}
                />
            </div>
            {active && <CircleCheck className={"absolute top-2 right-2 text-primary"}/>}
            <span className={"text-xs mb-1"}>{name}</span>
            <span className={"font-bold"}>{price} руб.</span>
        </div>
    )
}