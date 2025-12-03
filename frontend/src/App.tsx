import './App.css'
import {useEffect, useState} from "react";
import axios from "axios";
import {Link, Route, Routes} from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes.tsx";

export type AppUser = {
    id: string;
    username: string;
    avatarUrl: string;
    role: string;
}

function App() {
    const [user, setUser] = useState<AppUser | undefined | null>(undefined);

    const login = () => {
        const host = globalThis.location.host === 'localhost:5173' ? 'http://localhost:8080' : globalThis.location.origin

        window.open(host + '/oauth2/authorization/github', '_self')
    }

    const logout = () => {
        const host = globalThis.window.location.host === 'localhost:5173' ? 'http://localhost:8080' : globalThis.window.location.origin

        window.open(host + '/logout', '_self')
    }

    const fetchMe = () => {
        axios.get("api/v1/auth/me")
            .then(res => setUser(res.data))
            .catch(err => {
                setUser(null);
                console.error(err);
            })
    }

    useEffect(() => {
        fetchMe()
    }, []);

    return (
        <>
            <Link to="/secured">Secured</Link>
            <br/>
            <Routes>
                <Route path="/" element={<button onClick={login}>Login with Github</button>}/>
                <Route element={<ProtectedRoutes user={user}/>}>
                    <Route path="/secured" element={(
                        <>
                            Welcome back, {user?.username}! Du hast die rolle {user?.role}!
                            <img src={user?.avatarUrl} alt="Komische Bild o.O" width="150"
                                 style={{borderRadius: "50%"}}/>
                            <br/>
                            <button onClick={logout}>Logout</button>
                        </>
                    )
                    }/>
                </Route>
            </Routes>
        </>
    )
}

export default App
