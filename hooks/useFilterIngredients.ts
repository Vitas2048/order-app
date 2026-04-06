import {Ingridient} from "@prisma/client";
import {Api} from "@/services/api-client";
import React from "react";
import {useSet} from "react-use";

interface ReturnProps {
    ingredients: Ingridient[];
    loading: boolean;
    selectedIds: Set<string>;
    onAddId: (id: string) => void;
}


export const useFilterIngredients = (): ReturnProps => {
    const [ingredients, setIngredients] = React.useState<Ingridient[]>([]);
    const [loading, setLoading] = React.useState(true);

    const [selectedIds, { toggle }] = useSet(new Set<string>([]));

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
    return {ingredients: ingredients, loading: loading, selectedIds: selectedIds, onAddId: toggle};
}