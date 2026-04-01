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

                        </div>
                    </div>
                </div>
            </Container>
        </>
    );
}
