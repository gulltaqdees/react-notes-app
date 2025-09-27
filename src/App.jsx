// import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { onAuthStateChangedListner } from "./features/auth/authAPI";
import { setUser } from "./features/auth/authSlice";

export default function App(){
  const dispatch = useDispatch();

  useEffect(()=>{
    const unsubscribe = onAuthStateChangedListner((user)=>{
      dispatch(setUser(user));
    })
    return unsubscribe;
  },[dispatch]);

  return  <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-red-500 text-xl font-bold p-6 border rounded-lg shadow">
        Tailwind is working! ✅
      </div>
    </div>
}