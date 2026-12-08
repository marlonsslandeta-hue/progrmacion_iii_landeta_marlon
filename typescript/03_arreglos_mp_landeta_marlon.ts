
const numeros:number[]=[1,2,3,4,5];
console.log(`Arreglo de numeros de cursos: ${numeros}`);

const nombres:Array<string>=["Juan","Maria","Pedro"];
console.log(`Arreglo de nombres de estudiantes: ${nombres}`);

const booleanos:boolean[]=[true,false,true];
console.log(`Arreglo de confirmaciones de inscripcion: ${booleanos}`);

// Accediendo a elementos del arreglo
console.log(`Primer numero de curso: ${numeros[0]}`);
console.log(`Segundo estudiante: ${nombres[1]}`);
console.log(`Tercera confirmacion: ${booleanos[2]}`);

// Modificando elementos del arreglo
numeros[0]=10;
console.log(`Arreglo de cursos modificado: ${numeros}`);

nombres[1]="Ana";
console.log(`Arreglo de estudiantes modificado: ${nombres}`);

booleanos[2]=false;
console.log(`Arreglo de confirmaciones modificado: ${booleanos}`);

//Incluyendo elementos en el arreglo
numeros.push(6);
console.log(`Arreglo de cursos con elemento agregado: ${numeros}`);

nombres.push("Luis");
console.log(`Arreglo de estudiantes con elemento agregado: ${nombres}`);

//eliminando elementos del arreglo
numeros.pop();
console.log(`Arreglo de cursos con elemento eliminado: ${numeros}`);

// Longitud del arreglo

console.log("Longitud del arreglo de cursos: "+ numeros.length);
console.log("Longitud del arreglo de estudiantes: "+ nombres.length);
console.log("Longitud del arreglo de confirmaciones: "+ booleanos.length);

type Curso={
    estudiante:string;
    costo:number;
    inscrito:boolean;
}

const curso1:Curso={estudiante:"Juan Perez", costo:30, inscrito:true};
console.log("Curso 1: ", curso1);

const curso2:Curso={estudiante:"Maria Lopez", costo:25, inscrito:false};
console.log("Curso 2: ", curso2);

const curso3:Curso={estudiante:"Pedro Ruiz", costo:40, inscrito:true};
console.log("Curso 3: ", curso3);

const agenda:Curso[]=[
    curso1,
    curso2,
    curso3
];

console.log("Agenda de cursos: ", agenda);

// Accediendo a propiedades de los objetos en el arreglo
console.log(`Estudiante del primer curso: ${agenda[0].estudiante}`);
console.log(`Costo del segundo curso: ${agenda[1].costo}`);
console.log(`Confirmacion de inscripcion del tercer curso: ${agenda[2].inscrito}`);
// Filtrando cursos con inscripciones confirmadas
const cursosConfirmados= agenda.filter(curso=>curso.inscrito);
console.log("Cursos confirmados: ", cursosConfirmados);

// Mapeando nombres de estudiantes
const nombresEstudiantes= agenda.map(curso=>curso.estudiante);
console.log("Nombres de estudiantes: ", nombresEstudiantes);
