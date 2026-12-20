 "use client";
import {useState} from "react";
import {createClient} from "@/lib/supabase/client";
export default function Register(){
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [msg,setMsg]=useState("");
 async function submit(e:React.FormEvent){e.preventDefault();setMsg("Procesando...");try{
 const supabase=createClient();
 const {error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+"/login"}});
 setMsg(error?error.message:"Revisa tu correo para confirmar el registro.");
 }catch(err){setMsg(err instanceof Error?err.message:"No se pudo completar el registro.");}}
 return <main className="container section"><div className="card" style={{maxWidth:520,margin:"auto"}}><h1>Crear cuenta</h1><p className="muted">Usa un correo válido y una contraseña única. No compartas tus claves.</p><form onSubmit={submit}><label>Correo electrónico</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/><label>Contraseña (mínimo 10 caracteres)</label><input type="password" required minLength={10} value={password} onChange={e=>setPassword(e.target.value)} autoComplete="new-password"/><button className="btn">Registrarme</button></form><p role="status">{msg}</p><small>Para estudiantes menores de edad, el registro y tratamiento de datos debe contar con la supervisión y autorización correspondiente de sus representantes.</small></div></main>
}