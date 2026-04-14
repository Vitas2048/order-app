'use client';

import {cn} from '@/shared/lib/utils';
import React from 'react';
import {Dialog} from "@/shared/components/ui";
import {DialogContent, DialogTitle} from "@/shared/components/ui/dialog";
import {ChooseSize} from "@/shared/components/shared";
import {useRouter} from "next/navigation";
import {ProductWithRelations} from "@/@types/prisma";
import {ChooseShawarmaSize} from "@/shared/components/shared/modals/choose-shawarma-size-";
import {useCartStore} from "@/shared/store";
import toast from "react-hot-toast";

interface Props {
    product: ProductWithRelations;
    className?: string;
}

export const ChooseProductModal: React.FC<Props> = ({className, product}) => {
    const router = useRouter();
    const isShwaramaForm = Boolean(product.items[0].size != null);

    const firstItem = product.items[0];
    const addCartItem = useCartStore(state => state.addCartItem)
    const cartLoading = useCartStore(state => state.loading)

    const onSubmit = async (productItemId?: number, ingredients?: number[]) => {
        try {
            const itemId = productItemId ?? firstItem.id;
            await addCartItem({
                productItemId: itemId,
                ingredients
            });
            toast.success(`${product.name} добавлен в корзину`);
            router.back();
        } catch (e) {
            toast.error("Не удалось добавить в корзину");
            console.error(e)
        }
    }

    return (
        <Dialog open={Boolean(product)} onOpenChange={() => router.back()}>
            <DialogContent className={cn(
                "p-0 w-[1000px] max-w-[1060px] min-h-[500px] bg-white overflow-hidden flex flex-col !max-w-[1060px]",
                className)}>
                {
                    isShwaramaForm ? (
                        <ChooseShawarmaSize
                            imageUrl={product.imageUrl}
                            name={product.name}
                            ingredients={product.ingredients}
                            items={product.items}
                            onSubmit={onSubmit}
                            loading={cartLoading}
                        />
                    ) : <ChooseSize onSubmit={onSubmit}
                                    price={firstItem.price}
                                    imageUrl={product.imageUrl}
                                    name={product.name}
                                    loading={cartLoading}
                    />
                }
                <DialogTitle className="sr-only"/>
            </DialogContent>
        </Dialog>
    );
};
