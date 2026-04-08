import {prisma} from "@/prisma/prisma-client";
import {notFound} from "next/navigation";
import {Container, GroupVariants, ProductImage, Title} from "@/components/shared";

export default async function ProductPage({params}: { params: Promise<{ id: string }> }) {
    const {id} = await params;

    const product = await prisma.product.findFirst({
        where: {
            id: Number(id)
        }
    })
    if (!product) {
        return notFound();
    }
    return <Container className="flex flex-col my-10">
        <div className={'flex flex-1'}>
            <ProductImage imageUrl={product.imageUrl} size={20}/>

            <div className={'w-122.5 bg-[#F7F6F5] p-7'}>
                <Title text={product.name} size={"md"} className={"font-extrabold mb-1"}/>
                <p className={"text-gray-400"}> sa wofdnasnpinegwipnwionsoad'N </p>
                <GroupVariants items={[
                    {
                        name: 'M',
                        value: '1'
                    },
                    {
                        name: 'L',
                        value: '2'
                    },
                    {
                        name: 'XL',
                        value: '3',
                        disabled: true
                    },
                ]}
                               selectedValue={"2"}
                />
            </div>
        </div>
    </Container>;
}