'use client';

import React from "react";
import {cn} from "@/shared/lib/utils";
import {ErrorText, RequiredSymbol} from "@/shared/components/shared";
import {Input} from "@/shared/components/ui";
import {ClearButton} from "@/shared/components/shared/clear-button";
import {useFormContext} from "react-hook-form";

interface Props extends React.InputHTMLAttributes<HTMLInputElement>{
    name:string;
    label?:string;
    required?:boolean;
    className?:string;
}


export const FormInput: React.FC<Props> =  ({className, name, label, required, ...props}) => {
    const {register, formState: {errors}, watch, setValue} = useFormContext();
    const value = watch(name);
    const errorText = errors[name]?.message;
    const clear = () => {
        setValue(name, "", {shouldValidate: true});
    }
    console.log(value + ' ' + name);
    return (
        <div className={cn("", className)}>
            {
                label && (
                    <p className={"font-medium mb-2"}>
                        {label} {required && <RequiredSymbol/>}
                    </p>
                )
            }
            <div className={"relative"}>
                <Input className={"h-12 text-md pr-12"} {...register(name)} {...props}/>
                {value && <ClearButton onClick={clear}/>}
            </div>
            {errorText && <ErrorText text={errorText.toString()}/>}
        </div>
    )
}