'use client';

import React from 'react'
import {cn} from "@/shared/lib/utils";
import Image from "next/image";
import {Button} from "@/shared/components/ui";
import {CartButton, Container, SearchInput} from "@/shared/components/shared/index";
import {User} from "lucide-react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import toast from "react-hot-toast";


interface Props {
    className?: string;
    hasSearch?: boolean;
    hasCart?: boolean;
}

export const Header: React.FC<Props> = ({className, hasSearch = true, hasCart = true}) => {
    const searchParams = useSearchParams();
    React.useEffect(() => {
        if(searchParams.has('paid')) {
            toast.success("Заказ оплачен!")
        }
    }, []);
    return (
        <header className={cn('border-b', className)}>
            <Container className={'flex items-center justify-between py-8'}>
                {/* Левая часть */}
                <Link href={"/"}>
                    <div className={"flex items-center gap-4"}>
                        <Image src='/logo1.png' alt='Logo' width={50} height={50} className={"bg-background"}/>
                        <div>
                            <h1 className={"text-2xl uppercase font-black"}>Order App</h1>
                            <h1 className={"text-sm text-gray-400 leading-3"}>fullstack</h1>
                        </div>
                    </div>
                </Link>

                {hasSearch &&(
                    <div className={"mx-10 flex-1"}>
                        <SearchInput/>
                    </div>
                )}


                {/* Правая часть */}
                <div className="flex items-center gap-3">
                    <Button variant="default" className={"flex items-center gap-1"}>
                        <User size={16}/>Войти
                    </Button>
                    <div>
                        {hasCart && (
                            <CartButton/>
                        )}
                    </div>
                </div>
            </Container>
        </header>
    );
};