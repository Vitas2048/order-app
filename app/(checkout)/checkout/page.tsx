'use no memo';
'use client';


import toast from "react-hot-toast";
import {createOrder} from "@/app/actions";
import {
    CheckoutCart,
    CheckoutSideBar,
    Container,
    Title,
    CheckoutPersonal,
    CheckoutAddress,
    checkoutFormsSchema, CheckoutFormValues
} from "@/shared/components/shared";
import {UseCart} from "@/shared/hooks";
import {zodResolver} from "@hookform/resolvers/zod";
import {FormProvider, useForm} from "react-hook-form";
import React from "react";
import {Api} from "@/shared/services/api-client";
import {useSession} from "next-auth/react";


export default function CheckoutPage() {
    const {data: session} = useSession();
    const [submitting, setSubmitting] = React.useState(false);
    const {totalAmount, items, onClickCountButton, removeCartItem, loading} = UseCart();
    const form = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutFormsSchema),
        defaultValues: {
            email: "",
            firstName: "",
            lastName: "",
            phone: "",
            address: "",
            comment: "",
        }
    });

    React.useEffect(() => {
        async function fetchUserInfo() {
            const data = await Api.auth.getMe();
            const [firstName, lastName] = data.fullName.split(' ');

            form.setValue('firstName', firstName);
            form.setValue('lastName', lastName);
            form.setValue('email', data.email);
        }
        if(session) {
            fetchUserInfo()
        }
    }, [session]);

    const onSubmit = async (data: CheckoutFormValues) => {
        try {
            setSubmitting(true);
            const url = await createOrder(data);
            toast.success('Заказ создан, переход на оплату', {
                icon: '✅'
            });
            if (url) {
                location.href = url;
            }
        } catch (error) {
            console.log(error);
            toast.error('Не удалось создать заказ', {
                icon: '⚠️'
            });
            console.log(error);
            setSubmitting(false);
        }
    }

    return (
        <Container className={"mt-10"}>
            <Title text={"Оформление заказа"} className={"font-extrabold mb-8 text-[36px]"}/>
            <FormProvider {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <div className={"flex gap-10"}>
                        {/* Левая часть*/}
                        <div className={"flex flex-col gap-20 flex-1 mb-20"}>
                            <CheckoutCart items={items}
                                          onClickCountButton={onClickCountButton}
                                          removeCartItem={removeCartItem}
                                          loading={loading}
                            />
                            <CheckoutPersonal className={loading ? 'opacity-40 pointer-events-none' : ''}/>
                            <CheckoutAddress className={loading ? 'opacity-40 pointer-events-none' : ''}/>
                        </div>

                        {/* Правая часть*/}
                        <div className={"w-112.5"}>
                            <CheckoutSideBar totalAmount={totalAmount} loading={loading || submitting}/>
                        </div>
                    </div>
                </form>
            </FormProvider>


        </Container>
    );
}