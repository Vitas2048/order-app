import React from "react";
import {cn} from "@/shared/lib/utils";
import {useCategoryStore} from "@/shared/store/category";
import {Category} from "@prisma/client";
import { WhiteBlock } from "./white-block";
import {CheckoutItemDetails} from "@/shared/components/shared/checkout-item-details";
import {ArrowRight, Package, Percent, Truck} from "lucide-react";
import {Button, Skeleton} from "@/shared/components/ui";

interface Props {
    className?: string;
    totalAmount: number;
    loading?: boolean;
}

const TAXES = 15;
const DELIVERY = 250;

export const CheckoutSideBar: React.FC<Props> =  ({ className, totalAmount, loading}) => {
    const  tax = (totalAmount * TAXES / 100);
    const finalAmount = totalAmount + tax + DELIVERY;
    return (
        <WhiteBlock className={cn('p-6 sticky top-4', className)}>
            <div className="flex flex-col gap-1">
                <span className="text-xl">Итого:</span>
                {loading ? (
                    <Skeleton className="h-11 w-48" />
                ) : (
                    <span className="h-11 text-[34px] font-extrabold">{finalAmount} ₽</span>
                )}
            </div>

            <CheckoutItemDetails
                title={
                    <div className="flex items-center">
                        <Package size={18} className="mr-2 text-gray-400" />
                        Стоимость корзины:
                    </div>
                }
                value={loading ? <Skeleton className="h-6 w-16 rounded-[6px]" /> : `${totalAmount} ₽`}
            />
            <CheckoutItemDetails
                title={
                    <div className="flex items-center">
                        <Percent size={18} className="mr-2 text-gray-400" />
                        Налоги:
                    </div>
                }
                value={loading ? <Skeleton className="h-6 w-16 rounded-[6px]" /> : `${tax} ₽`}
            />
            <CheckoutItemDetails
                title={
                    <div className="flex items-center">
                        <Truck size={18} className="mr-2 text-gray-400" />
                        Доставка:
                    </div>
                }
                value={loading ? <Skeleton className="h-6 w-16 rounded-[6px]" /> : `${DELIVERY} ₽`}
            />

            <Button
                loading={loading}
                type="submit"
                className="w-full h-14 rounded-2xl mt-6 text-base font-bold">
                Перейти к оплате
                <ArrowRight className="w-5 ml-2" />
            </Button>
        </WhiteBlock>
    )
}