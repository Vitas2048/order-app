import {prisma} from "./prisma-client";
import {hashSync} from "bcrypt";
import {categories, ingredients, products} from "@/prisma/constants";

const randomPrice = (min: number, max: number) => {
    return Math.random() * (max - min) + min;
}

async function up() {
    await prisma.user.createMany({
        data: [
            {
                fullName: "John Doe",
                email: "john.doe@example.com",
                password: hashSync("1234567890", 10),
                verified: new Date(),
                role: 'USER'

            },
            {
                fullName: "Admin Doe",
                email: "admin.doe@example.com",
                password: hashSync("222222", 10),
                verified: new Date(),
                role: 'ADMIN'
            }
        ]
    })

    await prisma.category.createMany({
        data: categories
    });
    await prisma.ingredient.createMany({
        data: ingredients
    })
    await prisma.product.createMany({
        data: products
    })

    const shawarma1 = await prisma.product.create({
        data: {
            name: "Шаурма классик",
            imageUrl: "https://mf48.ru/wp-content/uploads/2025/01/2.shaurma-s-halapeno-copy.jpg",
            categoryId: 1,
            ingredients: {
                connect: ingredients.slice(0, 7)
            }
        }
    })
    const shawarma2 = await prisma.product.create({
        data: {
            name: "Шаурма сырная",
            imageUrl: "https://cdn-ru16.foodpicasso.com/assets/2024/10/15/f9683f7cf2eb41f1df81d396a4b92124---jpg_1000x_103c0_convert.jpg",
            categoryId: 1,
            ingredients: {
                connect: ingredients.slice(0, 7)
            }
        }
    })
    const shawarma3 = await prisma.product.create({
        data: {
            name: "Шаурма BBQ",
            imageUrl: "https://static.tildacdn.com/tild6263-6332-4463-a336-303338396336/_2022-07-24_13253114.png",
            categoryId: 1,
            ingredients: {
                connect: ingredients.slice(0, 7)
            }
        }
    })

    await prisma.productItem.createMany({
        data: [
            {
                productId: shawarma1.id,
                price: 200,
                size: 0
            },
            {
                productId: shawarma1.id,
                price: 300,
                size: 1
            },
            {
                productId: shawarma1.id,
                price: 400,
                size: 2
            },
            {
                productId: shawarma2.id,
                price: 250,
                size: 0
            },
            {
                productId: shawarma2.id,
                price: 350,
                size: 1
            },
            {
                productId: shawarma2.id,
                price: 450,
                size: 2
            }, {
                productId: shawarma3.id,
                price: 400,
                size: 0
            },
            {
                productId: shawarma3.id,
                price: 400,
                size: 1
            },
            {
                productId: shawarma3.id,
                price: 500,
                size: 2
            },
            ...Array.from({length: 15}, (_, i) => ({
                productId: i + 1,
                price: Math.floor(randomPrice(100, 500))
            }))
        ]
    })

    await prisma.cart.createMany({
        data: [
            {
                userId: 1,
                totalAmount: 0,
                token: "222"
            },
            {
                userId: 2,
                totalAmount: 0,
                token: "2232"
            }
        ]
    })

    await prisma.cartItem.create({
        data:
            {
                productItemId: 1,
                cartId: 1,
                quantity: 2,
                ingredients: {
                    connect: [{id: 1}, {id: 2}]
                }
            }
    })

}

async function down() {
    await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Category" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Product" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Ingredient" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "ProductItem" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Cart" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "CartItem" RESTART IDENTITY CASCADE`;
}

async function main() {
    try {
        await down();
        await up();
    } catch (e) {
        console.error(e);
    }
}

main().then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
