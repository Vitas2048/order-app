import React from 'react'
import {cn} from "@/shared/lib/utils";
import Image from "next/image";
import {Button} from "@/shared/components/ui";
import {Container, SearchInput} from "@/shared/components/shared/index";
import {ArrowRight, ShoppingCart, User} from "lucide-react";
import Link from "next/link";


interface Props {
    className?: string;
}

export const Header: React.FC<Props> = ({className}) => {
    return (
        <header className={cn('border border-b', className)}>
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

                <div className={"mx-10 flex-1"}>
                    <SearchInput/>
                </div>

                {/* Правая часть */}
                <div className="flex items-center gap-3">
                    <Button variant="default" className={"flex items-center gap-1"}>
                        <User size={16}/>Войти
                    </Button>
                    <div>
                    <Button className={"group relative"}>
                        <p>0 P</p>
                        <span className={"h-full w-[1px] bg-white/30 mx-3"}/>
                        <div className={"flex items-center gap-1 transition duration-300  group-hover:opacity-0"}>
                            <ShoppingCart className={"h-4 w-4 relative"}/>
                            <b>0</b>
                        </div>
                        <ArrowRight className="w-5 absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" />
                    </Button>
                    </div>
                </div>
            </Container>
        </header>
    );
};