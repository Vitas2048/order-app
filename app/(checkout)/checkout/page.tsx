'use client';
'use no memo';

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

export default function CheckoutPage() {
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

    const onSubmit = (data: CheckoutFormValues) => {
        console.log(data);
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
                            <CheckoutSideBar totalAmount={totalAmount} loading={loading}/>
                        </div>
                    </div>
                </form>
            </FormProvider>


        </Container>
    );
}