let lecturaCurso: any="8500";
lecturaCurso = 8500;
lecturaCurso= true;
lecturaCurso=null;


let lecturaCurso2:any="8500";
lecturaCurso2=8500;
let costoCurso:number=1500;
const totalCurso=lecturaCurso2+costoCurso;
console.log(`Costo total: ${totalCurso}`); //Costo total: 10000
lecturaCurso2=8500;
const totalCurso2=lecturaCurso2+costoCurso;
console.log(`Costo total: ${totalCurso2}`);

const lecturaCurso3:unknown="8500";
if( typeof lecturaCurso3 ==="string"){
    const totalCurso3 = parseInt(lecturaCurso3)+costoCurso;
    console.log(`Costo total: ${totalCurso3}`);
}else {
    console.log("El dato del curso no es un string valido");
}

function emergenciaAcademica(mensaje:string):never{
    throw new Error(mensaje);
}

const calificacion:number=40;
const limiteCritico:number=39;
if(calificacion>limiteCritico){
    emergenciaAcademica("ALERTA la calificacion del estudiante ha superado el limite establecido")
}
console.log("El sistema de capacitaciones online funciona correctamente");