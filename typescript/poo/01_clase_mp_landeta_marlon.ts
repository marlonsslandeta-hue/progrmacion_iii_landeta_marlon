
class estudiante {
    nombre:string;
    edad:number;
    constructor(nombre:string,edad:number){
        this.nombre=nombre;
        this.edad=edad;
    }

    registrarCurso(costo:number,descuento:number):void{
        if(costo> this.edad){
            throw new Error('El costo no puede ser mayor que la edad registrada. ');
        }
        this.edad-= costo+descuento;
        console.log(`${this.nombre} ha registrado un curso. Edad restante: ${this.edad} años`);
    }
}

const juan= new estudiante ('Juan Perez' , 70);
const maria =new estudiante('Maria Lopez', 65);
const pedro =new estudiante('Pedro Ruiz', 60);

console.log('Nombre del estudiante: ', juan.nombre);
console.log('Edad del estudiante: ', juan.edad);

juan.registrarCurso(30,10);
