import {z} from 'zod';


export const passwordSchema = z.string().min(6, {message: 'Пароль должен содержать не менее 6 символов'});

export const formLoginSchema = z.object({
    email: z.string().email({message: 'Неверный email'}),
    password: passwordSchema,
});

export const formRegisterSchema = formLoginSchema.merge(
    z.object({
        fullName: z.string().min(3, {message: 'Имя должно содержать не менее 3 символов'}),
        passwordConfirm: passwordSchema,
    })
).refine(data => data.password === data.passwordConfirm,
    {
        message: 'Пароли не совпадают',
        path: ['passwordConfirm']
    }
);

export type TFormLoginValues = z.infer<typeof formLoginSchema>;
export type TFormRegisterValues = z.infer<typeof formRegisterSchema>;