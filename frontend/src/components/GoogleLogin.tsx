import { GoogleLogin } from '@react-oauth/google';
import { useApi } from '../hooks/useAPI';
import { useCookies } from 'react-cookie';

export default () => {
    const { POST } = useApi();
    const [_, setCookie] = useCookies(['daily-words']);

    return (
        <GoogleLogin
            onSuccess={async credentialResponse => {
                try {
                    const googleToken = credentialResponse.credential;
                    if (!googleToken) throw new Error("Google credential not found");

                    const data = await POST("/auth/google", { token: googleToken });

                    const jwt = data?.token;
                    if (!jwt) throw new Error("JWT not returned from API");

                    setCookie('daily-words', jwt, {
                        path: '/',
                        sameSite: 'lax',
                        maxAge: 60 * 60 * 24 * 14,
                    });
                } catch (e) {
                    console.error(e);
                    console.log('Login Failed');
                }
            }}
            onError={() => {
                console.log('Login Failed');
            }}
        />
    );
}