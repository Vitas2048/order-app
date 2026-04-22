import React from 'react';
import {CartItemDTO} from "@/shared/services/dto/cart.dto";

interface Props {
    orderId: number;
    items: CartItemDTO[]
}

export const SuccessOrder: React.FC<Props> = ({orderId, items}) => (
    <div>
        <h1>Заказ # {orderId} Оплачен. Спасибо за покупку!</h1>

        <p>
            Заказ # {orderId} успешно оплачен. Список товаров:
        </p>
        <hr/>
        <ul>
            {items.map((item) => (
                <li key={item.id}>
                    {item.productItem.product.name} | {item.productItem.price} руб. x {item.quantity} шт. {' '}
                    = {item.productItem.price * item.quantity} руб.
                </li>
            ))
            }
        </ul>
    </div>
);
