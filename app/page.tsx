import {Container, Title, TopBar, Filter, ProductCard, ProductsGroupList} from "@/components/shared";


export default function Home() {
    return (
        <>
            <Container className={"mt-10"}>
                <Title text={"Вся Еда"} size={"lg"} className={"font-extrabold"}/>
            </Container>
            <TopBar/>
            <Container className={"mt-10 pb-14"}>
                <div className={"flex gap-15"}>
                    {/* Фильтр*/}
                    <div className={"w-62.5"}>
                        <Filter/>
                    </div>
                    {/* Список */}
                    <div className="flex-1">
                        <div className="flex flex-col gap-16">
                            <ProductsGroupList title="Шаурма" items={
                                [
                                    {
                                        id : 1,
                                        name : 'chizbargo',
                                        imageUrl: "https://media.dodostatic.net/image/r:584x584/019cb4a8168a70b59d0ace4518dcf61e.avif",
                                        price: 550,
                                        items: [{price: 550}]
                                    },
                                    {
                                        id : 2,
                                        name : 'chizbargo',
                                        imageUrl: "https://media.dodostatic.net/image/r:584x584/019cb4a8168a70b59d0ace4518dcf61e.avif",
                                        price: 550,
                                        items: [{price: 550}]
                                    },
                                    {
                                        id : 3,
                                        name : 'chizbargo',
                                        imageUrl: "https://media.dodostatic.net/image/r:584x584/019cb4a8168a70b59d0ace4518dcf61e.avif",
                                        price: 550,
                                        items: [{price: 550}]
                                    },

                                ]
                            } categoryId={1}/>
                            <ProductsGroupList title="Комбо" items={
                                [
                                    {
                                        id : 1,
                                        name : 'chizbargo',
                                        imageUrl: "https://media.dodostatic.net/image/r:584x584/019cb4a8168a70b59d0ace4518dcf61e.avif",
                                        price: 550,
                                        items: [{price: 550}]
                                    },
                                    {
                                        id : 2,
                                        name : 'chizbargo',
                                        imageUrl: "https://media.dodostatic.net/image/r:584x584/019cb4a8168a70b59d0ace4518dcf61e.avif",
                                        price: 550,
                                        items: [{price: 550}]
                                    },
                                    {
                                        id : 3,
                                        name : 'chizbargo',
                                        imageUrl: "https://media.dodostatic.net/image/r:584x584/019cb4a8168a70b59d0ace4518dcf61e.avif",
                                        price: 550,
                                        items: [{price: 550}]
                                    },
                                    {
                                        id : 4,
                                        name : 'chizbargo',
                                        imageUrl: "https://media.dodostatic.net/image/r:584x584/019cb4a8168a70b59d0ace4518dcf61e.avif",
                                        price: 550,
                                        items: [{price: 550}]
                                    },

                                ]
                            } categoryId={2}/>
                        </div>
                    </div>
                </div>
            </Container>
        </>
    );
}
