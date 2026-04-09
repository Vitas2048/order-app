import {Container, Title, TopBar, Filter, ProductsGroupList} from "@/shared/components/shared";
import {prisma} from "@/prisma/prisma-client";


export default async function Home() {
    const categories = await prisma.category.findMany({
        include: {
            products: {
                include: {
                    ingredients: true,
                    items: true
                }
            }
        }
    });
    return (
        <>
            <Container className={"mt-10"}>
                <Title text={"Вся Еда"} size={"lg"} className={"font-extrabold"}/>
            </Container>
            <TopBar categories={categories.filter((cats) => cats.products.length > 0)}/>
            <Container className={"mt-10 pb-14"}>
                <div className={"flex gap-15"}>
                    {/* Фильтр*/}
                    <div className={"w-62.5"}>
                        <Filter/>
                    </div>
                    {/* Список */}
                    <div className="flex-1">
                        <div className="flex flex-col gap-16">
                            {
                                categories.map(
                                    (category) =>
                                        category.products.length > 0 && (
                                            <ProductsGroupList
                                                categoryId={category.id}
                                                key={category.id}
                                                title={category.name}
                                                items={category.products}
                                            />
                                        ),
                                )
                            }
                        </div>
                    </div>
                </div>
            </Container>
        </>
    );
}
