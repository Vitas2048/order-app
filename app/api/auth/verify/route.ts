import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/prisma/prisma-client";

export async function GET(request: NextRequest) {
    try {
        const code = request.nextUrl.searchParams.get('code');
        if (!code) {
            return new Response('Code not found', {status: 400});
        }
        const verificationCode = await prisma.verificationCode.findFirst({
            where: {
                code
            }
        });
        if (!verificationCode) {
            return new Response('Verification code not found', {status: 400});
        }
        await prisma.user.update({
            where: {
                id: verificationCode.userId
            },
            data: {
                verified: new Date()
            }
        });
        await prisma.verificationCode.delete({
            where: {
                id: verificationCode.id
            }
        });
        return NextResponse.redirect(new URL('/?verified', request.url));
    } catch (e) {
        console.log('Error [VERIFY]', e);
    }
}