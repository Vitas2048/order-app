import {Ingridient} from "@prisma/client";
import {Api} from "@/services/api-client";
import React from "react";

interface ReturnProps {
    ingredients: Ingridient[];
    loading: boolean;
}


export const useFilterIngredients = (): ReturnProps => {
    const [ingredients, setIngredients] = React.useState<Ingridient[]>([]);
    const [loading, setLoading] = React.useState(true);
    React.useEffect(() => {
        async function fetchIngredients() {
            try {
                setLoading(true);
                const ingredients = await Api.ingredients.getAll();
                setIngredients(ingredients);
            } catch (e) {
                console.log(e);
            } finally {
                setLoading(false)
            }
        }

        fetchIngredients();
    }, []);
    return {ingredients: ingredients, loading: loading};
}