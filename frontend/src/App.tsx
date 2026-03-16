import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import { useCookies } from 'react-cookie'
import { styled } from 'styled-components'
import { Navigate } from 'react-router'
import { useApi } from './hooks/useAPI'
import { useTheme } from "./hooks/useTheme";

const Loading = lazy(() => import('./components/Loading'))
const Login = lazy(() => import('./pages/Login'))

const Navbar = lazy(() => import('./components/Navbar'))

const Home = lazy(() => import('./pages/Home'))
const Settings = lazy(() => import('./pages/Settings'))
const Admin = lazy(() => import('./pages/Admin'))

const Container = styled.div`
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
`

type Status = "LOADING" | "AUTH" | "NOAUTH"

export default () => {
    useTheme();

    const { GET } = useApi();
    const [auth, setAuth] = useState<Status>("LOADING");
    const [cookies] = useCookies(['daily-words']);

    useEffect(() => {
        setAuth("LOADING");
        GET("/auth/check").then(() => setAuth("AUTH")).catch(() => setAuth("NOAUTH"));
    }, [cookies['daily-words']]);

    switch (auth) {
        case "NOAUTH":
            return (
                <Suspense fallback={<Loading />}>
                    <Container>
                        <Routes>
                            <Route path="*" element={<Login />} />
                        </Routes>
                    </Container>
                </Suspense>
            );
        case "AUTH":
            return (
                <Suspense fallback={<Loading />}>
                    <Container>
                        <Navbar />
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/admin" element={<Admin />} />
                            <Route path="*" element={<Navigate to="/" />} />
                        </Routes>
                    </Container>
                </Suspense>
            );
        default:
            return <Loading />;
    }
}