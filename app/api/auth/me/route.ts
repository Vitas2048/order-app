import {getUserSession} from "@/shared/lib/get-user-session";
import {prisma} from "@/prisma/prisma-client";
import {NextResponse} from "next/server";

const dynamic = 'force-dynamic';

export async function GET(req: any, res: any) {
    try {
        const user = await getUserSession();
        if (!user) {
            return new Response("Unauthorized", {status: 401});
        }

        const data = await prisma.user.findUnique({
            where: {
                id: Number(user.id)
            },
            select: {
                fullName: true,
                email: true,
                password: false
            }
        });
        return NextResponse.json(data);
    } catch (error) {
        console.log("[USER GET]", error);
    }
}