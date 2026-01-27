import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            if (account?.provider === 'google') {
                try {
                    await dbConnect();

                    // Check if user exists
                    const existingUser = await User.findOne({ email: user.email });

                    if (!existingUser) {
                        // Create new user from Google profile
                        await User.create({
                            email: user.email,
                            firstName: profile?.given_name || user.name?.split(' ')[0] || 'User',
                            lastName: profile?.family_name || user.name?.split(' ').slice(1).join(' ') || '',
                            googleId: profile?.sub,
                            image: user.image,
                            provider: 'google',
                        });
                    } else if (!existingUser.googleId) {
                        // Link Google account to existing user
                        await User.updateOne(
                            { email: user.email },
                            {
                                $set: {
                                    googleId: profile?.sub,
                                    image: user.image
                                }
                            }
                        );
                    }
                } catch (error) {
                    console.error('Error during Google sign in:', error);
                    return false;
                }
            }
            return true;
        },
        async jwt({ token, user, account }) {
            if (account?.provider === 'google') {
                try {
                    await dbConnect();
                    const dbUser = await User.findOne({ email: token.email });
                    if (dbUser) {
                        token.id = dbUser._id.toString();
                        token.firstName = dbUser.firstName;
                        token.lastName = dbUser.lastName;
                    }
                } catch (error) {
                    console.error('JWT callback error:', error);
                }
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id;
                session.user.firstName = token.firstName;
                session.user.lastName = token.lastName;
            }
            return session;
        },
    },
    pages: {
        signIn: '/account',
        error: '/account',
    },
    session: {
        strategy: 'jwt',
    },
    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
