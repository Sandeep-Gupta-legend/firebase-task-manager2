"use client"

import { useState } from "react";
import {createUserWithEmailAndPassword} from "firebase/auth";
import auth from "@/lib/auth";

export default function RegisterPage(){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleRegister = async(e: React.FormEvent)=>{
        e.preventDefault();

        try{
            await createUserWithEmailAndPassword(
                auth,email,password
            );
            alert("Account created Successfully");
        }
        catch(error:any){
            alert(error.message);
        }
    };
    return(
        <main className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow">
                
            </div>
        </main>
    )
}