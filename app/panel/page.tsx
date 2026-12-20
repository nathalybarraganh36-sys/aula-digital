 "use client";
import {useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";
export default function Panel(){const [email,setEmail]=useState("");const [ready,setReady]=useState(false);
 useEffect(()=>{const s=createClient();s.auth.getUser().then(({data})=>{setEmail(data.user?.email||"");setReady(true);});},[]);
 async function logout(){const s=createClient();await s.auth.signOut();window.location.href="/";}
 if(!ready)return <main className="container section">Cargando...</main>;
 if(!email)return <main className="container section"><div className="card"><h1>Acceso requerido</h1><a className="btn" href="/login">Iniciar sesión</a></div></main>;
 return <main className="container section"><h1>Panel del estudiante</h1><p>Sesión iniciada: {email}</p><div className="grid"><div className="card"><h3>Mis materias</h3><p>Las inscripciones aparecerán aquí cuando se configure el panel académico.</p></div><div className="card"><h3>Mis diplomas</h3><p>Los diplomas aparecerán cuando se implementen las reglas de aprobación.</p></div><div className="card"><h3>Mi progreso</h3><p>Tu avance se mostrará cuando el docente registre actividades y calificaciones.</p></div></div><button className="btn" onClick={logout}>Cerrar sesión</button></main>
}