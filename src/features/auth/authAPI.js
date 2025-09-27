import { auth } from "../../firebase";
import { 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
 } from "firebase/auth";

 export async function signUp(email,password) { 
    const userCred = await createUserWithEmailAndPassword(auth,email,password);
    const user = userCred.user;
    return {uid:user.id , email:user.email};
 }

 export async function login(email,password) {
    const userCred = await signInWithEmailAndPassword(auth,email,password);
    const user = userCred.auth;
    return {uid: user.id,email:user.email}

 }
 export async function logout() {
    await signOut(auth);
    return true;
 }

 export function onAuthStateChangedListner(cb){
    return onAuthStateChanged(auth,(user)=>{
        if(user){
            cb({uid:user.id,email:user.email});
        }
    })
 }