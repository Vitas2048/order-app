"use client";

import React from "react";
import {AdressInput, ErrorText, WhiteBlock} from "@/shared/components/shared";
import {FormTextarea} from "@/shared/components/shared/form/form-textarea";
import {Controller, useFormContext} from "react-hook-form";

interface Props {
    className?: string;
}


export const CheckoutAddress: React.FC<Props> = ({className}) => {
    const {control} = useFormContext();
    return (
        <WhiteBlock title={"3. Адрес доставки"} className={className}>
            <div className={"flex flex-col gap-5"}>
                <Controller
                    control={control}
                    render={({field, fieldState}) => <>
                        <AdressInput onChange={field.onChange}/>
                        {fieldState.error && <ErrorText text={fieldState.error.message}/>}
                    </>}
                    name={'address'}/>

                <FormTextarea name={"comment"} rows={5} className={"text-base"} placeholder={"Комментарий к заказу"}/>
            </div>
        </WhiteBlock>
    )
}