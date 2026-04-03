import {axiosInstance} from "@/services/instance";
import {Ingridient} from "@prisma/client";
import {ApiRoutes} from "@/services/constants";

export const getAll = async (): Promise<Ingridient[]> => {
    return (await axiosInstance.get<Ingridient[]>(ApiRoutes.INGREDIENTS)).data;
}