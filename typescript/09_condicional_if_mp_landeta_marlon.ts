const nivelCurso:number=80;
const calificacionEstudiante:number=60;
const asistenciaCurso:number=70;

const nivelRendimiento:number=nivelCurso+calificacionEstudiante+asistenciaCurso;

let clasificacion:"baja"|"media"|"alta"|"critica";

if(nivelRendimiento<100){
    clasificacion="baja";
}else if(nivelRendimiento>=100 && nivelRendimiento<200){
    clasificacion="media";
}else if(nivelRendimiento>=200 && nivelRendimiento<300){
    clasificacion="alta";
}else{
    clasificacion="critica";
}

console.log(`Nivel de rendimiento: ${nivelRendimiento}, Clasificación: ${clasificacion}`);

const presupuesto:number=7000;
const costoCurso:number=3000;
const reserva:number=1000;

const estadoInscripcion:string=presupuesto-costoCurso >= reserva
    ?"Inscripcion autorizada"
    :"Alerta de presupuesto";
console.log(`Estado de la inscripcion ${estadoInscripcion}`);

const costoBeca:number|null=null;
const costoCapacitacion:Number=1500;

const costoEstimado:number=costoBeca ?? costoCapacitacion;
console.log(`Costo estimado ${costoEstimado}`);