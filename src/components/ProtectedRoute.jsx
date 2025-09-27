import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoutes(){
    const {user,loading} = useSelector(store=>store.auth);

    if(loading){
        return <p>Loading...</p>
    }

    return user ? <Outlet /> :  <Navigate to="auth/login" replace/>  
}