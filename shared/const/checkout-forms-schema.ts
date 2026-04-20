import {z} from "zod";

export const checkoutFormsSchema = z.object({
    firstName: z.string().min(2, "Имя должно содержать не менее 2 символов"),
    lastName: z.string().min(2, "Фамилия должна содержать не менее 2 символов"),
    email: z.string().email("Неверный email"),
    phone: z.string().min(10, "Телефон должен содержать не менее 10 символов"),
    address: z.string().min(2, "Адрес должен содержать не менее 2 символов"),
    comment: z.string().optional()
})

export type CheckoutFormValues = z.infer<typeof checkoutFormsSchema>;

export const ADRESS_TOKEN = process.env.DADATA_TOKEN;