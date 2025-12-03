import {Navigate, Outlet} from "react-router-dom";

type Props = {
    user: string | undefined | null
}

export default function ProtectedRoutes(props: Props) {
    if (props.user === undefined) {
        return <div>Loading...</div>
    }

    return (
        props.user ? <Outlet/> : <Navigate to="/"/>
    )
}