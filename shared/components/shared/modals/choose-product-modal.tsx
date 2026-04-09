'use client';

import { cn } from '@/shared/lib/utils';
import React from 'react';
import {Dialog} from "@/shared/components/ui";
import {DialogContent, DialogTitle} from "@/shared/components/ui/dialog";
import {ChooseSize} from "@/shared/components/shared";
import { useRouter } from "next/navigation";
import {ProductWithRelations} from "@/@types/prisma";
import {ChooseShawarmaSize} from "@/shared/components/shared/modals/choose-shawarma-size-";

interface Props {
    product: ProductWithRelations;
    className?: string;
}

export const ChooseProductModal: React.FC<Props> = ({ className, product}) => {
    const router = useRouter();
    const isShwaramaForm = Boolean(product.items[0].size != null);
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
                        />
                    ) : <ChooseSize imageUrl={product.imageUrl} name={product.name}/>
                }
                <DialogTitle className="sr-only"/>
            </DialogContent>
        </Dialog>
    );
};
