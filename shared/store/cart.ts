import {create} from "zustand";
import {Api} from "@/shared/services/api-client";
import {CartStateItem, getCartDetails} from "@/shared/lib";
import {CreateCartItemValues} from "@/shared/services/dto/cart.dto";

export interface CartState {
    loading: boolean;
    error: boolean;
    totalAmount: number;
    items: CartStateItem[];

    /* Получение товаров из корзины */
    fetchCartItems: () => Promise<void>;

    /* Запрос на обновление количества товара */
    updateItemQuantity: (id: number, quantity: number) => Promise<void>;

    /* Запрос на добавление товара в корзину */
    addCartItem: (values: any) => Promise<void>;

    /* Запрос на удаление товара из корзины */
    removeCartItem: (id: number) => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
    items: [],
    error: false,
    loading: false,
    totalAmount: 0,
    fetchCartItems: async () => {
        try {
            set({loading: true, error: false});
            const data = await Api.cart.getCart();
            set(getCartDetails(data));
        } catch (e) {
            set({error: true, loading: false});
        } finally {
            set({loading:false})
        }
    },
    updateItemQuantity: async (id: number, quantity: number) => {
        try {
            set({loading: true, error: false});
            const data = await Api.cart.updateCartItemQuantity(id, quantity);
            set(getCartDetails(data));
        } catch (e) {
            set({error: true, loading: false});
        } finally {
            set({loading:false})
        }
    },
    removeCartItem: async (id: number) => {
        try {
            set({loading: true, error: false});
            const data = await Api.cart.removeCartItem(id);
            set(getCartDetails(data));
        } catch (e) {
            set({error: true, loading: false});
        } finally {
            set({loading:false})
        }
    },
    addCartItem: async (values: CreateCartItemValues) => {
        try {
            set({loading: true, error: false});
            const data = await Api.cart.addCartItem(values);
            set(getCartDetails(data));
        } catch (e) {
            set({error: true, loading: false});
        } finally {
            set({loading:false})
        }
    }

}));