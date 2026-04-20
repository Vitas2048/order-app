'use client';

import {cn} from '@/shared/lib/utils';
import React from 'react';
import {Dialog} from "@/shared/components/ui";
import {DialogContent, DialogTitle} from "@/shared/components/ui/dialog";
import {ProductForm} from "@/shared/components/shared";
import {useRouter} from "next/navigation";
import {ProductWithRelations} from "@/@types/prisma";

interface Props {
    product: ProductWithRelations;
    className?: string;
}

export const ChooseProductModal: React.FC<Props> = ({className, product}) => {
    const router = useRouter();
    return (
        <Dialog open={Boolean(product)} onOpenChange={() => router.back()}>
            <DialogContent className={cn(
                "p-0 w-[1000px] max-w-[1060px] min-h-[500px] bg-white overflow-hidden flex flex-col !max-w-[1060px]",
                className)}>
                <ProductForm product={product} onSubmit1={() => router.back()}/>
                <DialogTitle className="sr-only"/>
            </DialogContent>
        </Dialog>
    );
};
