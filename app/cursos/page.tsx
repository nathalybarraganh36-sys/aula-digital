import {subjects} from "@/lib/courses";
export default async function Courses({searchParams}:{searchParams:Promise<{curso?:string}>}) {
 const {curso}=await searchParams;
 return <main className="container section"><h1>{curso||"Cursos"} </h1><p className="muted">Materias de referencia. Los contenidos específicos y las planificaciones deben revisarse con el currículo vigente.</p><div className="grid">{subjects.map(s=><article className="card" key={s}><h3>{s}</h3><p className="muted">Lecciones, actividades, recursos y evaluación por incorporar.</p></article>)}</div></main>
}