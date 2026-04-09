export const mapSize = {
    0: 'M',
    1: 'L',
    2: 'XL'
} as const;

export const CHOOSE_SHAWARMA_SIZE = "Выберите размер";

export const shawarmaSizes = Object.entries(mapSize).map(([value, name]) => ({
    name,
    value
}));

export type ShawarmaSize = keyof typeof mapSize;