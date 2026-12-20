import Link from "next/link";
const features = [
 ["📘","Materias y cursos","Contenidos organizados desde Inicial hasta Bachillerato."],
 ["🎬","Videos educativos","Acceso a videos de YouTube mediante enlaces y listas seleccionadas."],
 ["📚","Biblioteca digital","Lecturas y recursos con permisos de uso."],
 ["🧩","Juegos educativos","Actividades para practicar jugando."],
 ["📝","Tareas y evaluaciones","Prácticas, cuestionarios y seguimiento académico."],
 ["🏅","Diplomas imprimibles","Reconocimientos por materia y por curso, al cumplir los requisitos."]
];
export default function Home() {
 return <>
  <section className="hero"><div className="container">
   <p><b>PLATAFORMA EDUCATIVA</b></p><h1>Aprende a tu ritmo.<br/>Alcanza tus metas.</h1>
   <p className="muted" style={{maxWidth:620,fontSize:"1.1rem"}}>Un espacio de aprendizaje y práctica para estudiantes de Educación Inicial, EGB y Bachillerato.</p>
   <p style={{display:"flex",gap:12,flexWrap:"wrap"}}><Link className="btn" href="/niveles">Explorar cursos</Link><Link className="btn secondary" href="/registro">Crear cuenta</Link></p>
  </div></section>
  <section className="section container"><h2>Todo el aprendizaje en un solo lugar</h2><div className="grid">
   {features.map(([icon,title,desc])=><article className="card" key={title}><div style={{fontSize:30}}>{icon}</div><h3>{title}</h3><p className="muted">{desc}</p></article>)}
  </div></section>
  <section className="section container"><div className="card"><h2>Una plataforma para cada etapa</h2><p className="muted">Explora Inicial, Educación General Básica y Bachillerato.</p><Link className="btn" href="/niveles">Ver niveles educativos</Link></div></section>
 </>;
}