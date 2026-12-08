type perfil={
    nombre:string;
    edad:number;
    correo:string;
    activo:boolean;
};

const perfil1:perfil={
    nombre:"Marlon Landeta",
    edad:30,
    correo:"marlon.landeta@gmail.com",
    activo:true
};
console.log(`Perfil del estudiante: ${perfil1.nombre}, Edad: ${perfil1.edad}, Correo: ${perfil1.correo}, Activo: ${perfil1.activo}`);

interface Curso{
    id:number;
    estudiante:string;
    edad:number;
    costo:number;
    disponible:boolean;
};

const curso1:Curso={
    id:1,
    estudiante:"Maria Lopez",
    edad:30,
    costo:30,
    disponible:true
};
console.log(`Curso 1: ${curso1.estudiante}, Costo: ${curso1.costo}, Disponible: ${curso1.disponible}`);

const curso2:Curso={
    id:2,
    estudiante:"Pedro Ruiz",
    edad:25,
    costo:25,
    disponible:false
};
console.log(`Curso 2: ${curso2.estudiante}, Costo: ${curso2.costo}, Disponible: ${curso2.disponible}`);

const cursos: Array<Curso>=[curso1,curso2];
console.log("Lista de cursos: ");
cursos.forEach((curso)=>{
    console.log(`ID: ${curso.id}, Estudiante: ${curso.estudiante}, Costo: ${curso.costo}, Disponible: ${curso.disponible}`);
});