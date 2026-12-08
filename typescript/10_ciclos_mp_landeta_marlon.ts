const calificaciones:number[]=[420.-1,788,0,1200,1500,2000,-50,650];

let estudiantesAprobados:number =0;
let estudiantesEnRecuperacion:number=0;
let registrosInvalidos:number=0;

for (const calificacion of calificaciones){
    if(calificacion<0){
        registrosInvalidos++
        console.log(`Registro invalido: ${calificacion}`);
    } else if (calificacion <= 1000){
        estudiantesEnRecuperacion++
        console.log(`Estudiante en recuperacion: ${calificacion}`);
    }else {
        estudiantesAprobados++
        console.log(`Registro valido: ${calificacion}`);
    }
}

console.log(`Total de estudiantes aprobados : ${estudiantesAprobados}`);
console.log(`Total de estudiantes en recuperacion : ${estudiantesEnRecuperacion}`);
console.log(`Total de registros invalidos : ${registrosInvalidos}`);