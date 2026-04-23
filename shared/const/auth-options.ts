import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import {prisma} from "@/prisma/prisma-client";
import {compare, hashSync} from "bcrypt";
import {UserRole} from "@prisma/client";
import {AuthOptions} from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: AuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_ID || "",
            clientSecret: process.env.GOOGLE_SECRET || "",
        }),
        GitHubProvider({
            clientId: process.env.GITHUB_ID || "",
            clientSecret: process.env.GITHUB_SECRET || "",
            profile(profile) {
                return {
                    id: profile.id,
                    email: profile.email,
                    name: profile.name || profile.login,
                    image: profile.avatar_url,
                    role: 'USER' as UserRole
                }
            }
        }),
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: {label: 'Email', type: 'email'},
                password: {label: 'Password', type: 'password'},
            },
            async authorize(credentials) {
                if (!credentials) return null;
                const values = {
                    email: credentials.email,
                };
                const user = await prisma.user.findUnique({
                    where: values
                });
                if (!user) return null;
                const isPasswordValid = await compare(credentials.password, user.password);
                if (!isPasswordValid) return null;
                if (!user.verified) return null;
                return {id: user.id, email: user.email, name: user.fullName, role: user.role};
            }
        })
    ],
    secret: process.env.NEXT_AUTH_SECRET,
    session: {
        strategy: 'jwt',
    },
    callbacks: {
        async signIn({user, account}) {
            try {
                if (account?.provider === 'credentials') {
                    return true;
                }
                if(!user.email) {
                    return false;
                }
                const findUser = await prisma.user.findFirst({
                    where: {
                        OR: [
                            {email: user.email},
                            {provider: account?.provider, providerId: account?.providerAccountId}
                        ]
                    }
                });
                if (findUser) {
                    await prisma.user.update({
                        where: {id: findUser.id},
                        data: {provider: account?.provider,
                            providerId: account?.providerAccountId}
                    });
                    return true;
                }
                await prisma.user.create({
                    data: {
                        email: user.email,
                        fullName: user.name || 'User #' + user.id,
                        provider: account?.provider,
                        providerId: account?.providerAccountId,
                        verified: new Date(),
                        password: hashSync(user.id.toString(), 10)
                    }
                })
                return true;
            } catch (e) {
                console.log('Error [SIGNIN]', e);
                return false;
            }
        },
        async jwt({token}) {
            if (!token.email) return token;
            const findUser = await prisma.user.findFirst({
                where: {
                    email: token.email
                }
            });
            if (findUser) {
                token.id = String(findUser.id);
                token.email = findUser.email;
                token.fullName = findUser.fullName;
                token.role = findUser.role
            }
            return token;
        },
        session({session, token}) {
            if (session?.user) {
                session.user.id = token.id;
                session.user.role = token.role;
            }
            return session;
        }
    }
};