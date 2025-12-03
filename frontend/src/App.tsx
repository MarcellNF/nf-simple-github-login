import './App.css'
import {useEffect, useState} from "react";
import axios from "axios";

function App() {
    const [username, setUsername] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    const login = () => {
        const host = globalThis.location.host === 'localhost:5173' ? 'http://localhost:8080' : globalThis.location.origin

        window.open(host + '/oauth2/authorization/github', '_self')
    }

    const fetchMe = () => {
        axios.get("api/v1/auth/me")
            .then(res => setUsername(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        fetchMe()
    }, []);

    return (
        <>
            {loading && <p>Loading...</p>}
            {username || <button onClick={login}>Login with Github</button>}
        </>
    )
}

export default App
