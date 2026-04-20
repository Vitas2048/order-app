'use client'

import React from "react";
import {useCartStore} from "@/shared/store";
import toast from "react-hot-toast";
import {ProductWithRelations} from "@/@types/prisma";
import {ChooseShawarmaSize} from "@/shared/components/shared/modals/choose-shawarma-size-";
import {ChooseSize} from "@/shared/components/shared/choose-size";

interface Props {
    product: ProductWithRelations;
    className?: string;
    onSubmit1?: VoidFunction;
}


export const ProductForm: React.FC<Props> = ({product, className, onSubmit1}) => {

    const addCartItem = useCartStore(state => state.addCartItem)
    const cartLoading = useCartStore(state => state.loading)

    const firstItem = product.items[0];
    const isShwaramaForm = Boolean(firstItem.size != null);

    const onSubmit = async (productItemId?: number, ingredients?: number[]) => {
        try {
            const itemId = productItemId ?? firstItem.id;
            await addCartItem({
                productItemId: itemId,
                ingredients
            });
            toast.success(`${product.name} добавлен в корзину`);
            onSubmit1?.();
        } catch (e) {
            toast.error("Не удалось добавить в корзину");
            console.error(e)
        }
    }

    if (isShwaramaForm) {
        return <ChooseShawarmaSize
            imageUrl={product.imageUrl}
            name={product.name}
            ingredients={product.ingredients}
            items={product.items}
            onSubmit={onSubmit}
            loading={cartLoading}
        />
    }
    return <ChooseSize onSubmit={onSubmit}
                       price={firstItem.price}
                       imageUrl={product.imageUrl}
                       name={product.name}
                       loading={cartLoading}
    />
}