'use client';

import React from 'react'
import {cn} from "@/shared/lib/utils";
import Image from "next/image";
import {AuthModal, CartButton, Container, ProfileButton, SearchInput} from "@/shared/components/shared/index";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import toast from "react-hot-toast";


interface Props {
    className?: string;
    hasSearch?: boolean;
    hasCart?: boolean;
}

const Header: React.FC<Props> = ({className, hasSearch = true, hasCart = true}) => {
    const [openAuthModal, setOpenAuthModal] = React.useState(false);
    const searchParams = useSearchParams();
    React.useEffect(() => {
        let toastMessage = "";
        if (searchParams.has('paid')) {
            toastMessage = "Заказ оплачен!";
        }
        if (searchParams.has("verified")) {
            toastMessage = "Регистрация прола укспешно"
        }
        if (toastMessage != '') toast.success(toastMessage);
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

                {hasSearch && (
                    <div className={"mx-10 flex-1"}>
                        <SearchInput/>
                    </div>
                )}


                {/* Правая часть */}
                <div className="flex items-center gap-3">
                    <AuthModal open={openAuthModal} onClose={() => setOpenAuthModal(false)}/>
                    <ProfileButton onClickSignIn={() => setOpenAuthModal(true)}/>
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
export default Header