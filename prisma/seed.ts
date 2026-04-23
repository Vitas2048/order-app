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

    await prisma.story.createMany({
        data: [
            {
                previewImageUrl:
                    'https://i.pinimg.com/736x/5d/af/75/5daf75b5bac62fc93618e6dd07eb0aaf.jpg',
            },
            {
                previewImageUrl:
                    'https://i.pinimg.com/736x/af/e7/f4/afe7f4346a4183ec1f50042c7ddebdc4.jpg',
            },
            {
                previewImageUrl:
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKPp0bWC7EvXUfzhC6cYIpkrCuR9E4hAVh8A&s',
            },
            {
                previewImageUrl:
                    'https://avatars.mds.yandex.net/get-shedevrum/11511289/a4fedf13bb5011ee862d22d0c3bbf3a3/orig',
            },
            {
                previewImageUrl:
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGMTATfFyd5_EJZiChkR4gSBHXHJm_5cCzsQ&s',
            },
            {
                previewImageUrl:
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR20BQilnIafnw-o4NN7x5U_J-TUxWJlrgK8Q&s',
            },
        ],
    });

    await prisma.storyItem.createMany({
        data: [
            {
                storyId: 1,
                sourceUrl:
                    'https://www.med-practic.com/uploades/folder_8/20181408172828214.jpg',
            },
            {
                storyId: 2,
                sourceUrl:
                    'https://don24.ru/uploads/2023/01/%D0%B7%D0%B4%D0%BE%D1%80%D0%BE%D0%B2%D1%8C%D0%B5-Hc_Zp4jNi48Otsxj2gv1L9dBa4mdBDsK/%D1%88%D0%B0%D1%83%D1%80%D0%BC%D0%B0-tmWc1K72ESD2GyrpAbcPY0QRJgUTJQ4G.jpg',
            },
            {
                storyId: 3,
                sourceUrl:
                    'https://cs14.pikabu.ru/post_img/big/2021/10/08/0/1633640430132180477.jpg',
            },
            {
                storyId: 4,
                sourceUrl:
                    'https://cool.klev.club/uploads/posts/2025-05/707/thumbs/shaurma_1_a593ec6b.jpg',
            },
            {
                storyId: 5,
                sourceUrl:
                    'https://pozdravims.ru/wp-content/uploads/2026/03/kartinka-s-dnyom-shaurmy.jpg',
            },
        ],
    });



}

async function down() {
    await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Category" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Product" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Ingredient" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "ProductItem" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Cart" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "CartItem" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "StoryItem" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Story" RESTART IDENTITY CASCADE`;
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
