import {Navigate, Outlet} from "react-router-dom";
import type {AppUser} from "./App.tsx";

type Props = {
    user: AppUser | undefined | null
}

export default function ProtectedRoutes(props: Props) {
    if (props.user === undefined) {
        return <div>Loading...</div>
    }

    return (
        props.user ? <Outlet/> : <Navigate to="/"/>
    )
}