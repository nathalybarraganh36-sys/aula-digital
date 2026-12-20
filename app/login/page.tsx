 "use client";
import {useState} from "react";
import {createClient} from "@/lib/supabase/client";
export default function Login(){
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [msg,setMsg]=useState("");
 async function submit(e:React.FormEvent){e.preventDefault();try{const s=createClient();const {error}=await s.auth.signInWithPassword({email,password});if(error)throw error;window.location.href="/panel";}catch(err){setMsg(err instanceof Error?err.message:"No se pudo ingresar.");}}
 return <main className="container section"><div className="card" style={{maxWidth:520,margin:"auto"}}><h1>Ingresar</h1><form onSubmit={submit}><label>Correo electrónico</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/><label>Contraseña</label><input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/><button className="btn">Ingresar</button></form><p role="status">{msg}</p></div></main>
}