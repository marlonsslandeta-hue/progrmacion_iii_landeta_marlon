console.log("Enumeraciones en TypeScript para capacitaciones online: ");
enum Especialidad{
    Programacion="Programacion",
    DisenoGrafico="Diseño Grafico",
    MarketingDigital="Marketing Digital"
}

const especialidadElegida: Especialidad=Especialidad.Programacion;
console.log(`La especialidad seleccionada es: ${especialidadElegida}`);

enum EstadoInscripcion{
    Confirmada=1,
    Cancelada,
    Pendiente
}

const estadoInscripcion: EstadoInscripcion=EstadoInscripcion.Confirmada;
console.log(`El estado de la inscripcion es: ${estadoInscripcion}`);

console.log("Uniones en TypeScript: ");
type ID=number|string;

const idEstudiante1: ID=123;
console.log(`ID del estudiante 1: ${idEstudiante1}`);

const idEstudiante2: ID="EST123";
console.log(`ID del estudiante 2: ${idEstudiante2}`);

type ResultadoCurso="Aprobado"|"Pendiente";

const resultado1: ResultadoCurso="Aprobado";
console.log(`Resultado del curso: ${resultado1}`);
type Modalidad="Virtual"|"Presencial"|"Hibrida"|"Autonoma";

const modalidad1: Modalidad ="Virtual";
console.log(`Modalidad del curso 1: ${modalidad1}`);

const modalidad2: Modalidad ="Presencial";
console.log(`Modalidad del curso 2: ${modalidad2}`);

type dado=1|2|3|4|5|6;
const dado: dado=4;
console.log(`Valor de referencia: ${dado}`);