function calcularCosto(costo: number, cantidad: number): number {
    return costo * cantidad;
}

const costoCurso: number = 150;
const cantidadCursos: number = 2;
const costoTotal: number = calcularCosto(costoCurso, cantidadCursos);

console.log(`Costo total de los cursos: ${costoTotal} USD`);


function calcularCostoFinal(
    costoBase: number, descuento: number, recargo: number
): number {
    return costoBase * descuento - recargo;
}

const costoBase: number = 200;
const descuento: number = 0.85;
const recargo: number = 10;

const costoFinal: number = calcularCostoFinal(
    costoBase, descuento, recargo
);

console.log(`Costo final del curso: ${costoFinal} USD`);


function puedeInscribirse(
    presupuesto: number, costo: number, reserva: number,
    calificacion: number, incremento: number
): boolean {
    const presupuestoDisponible: number = presupuesto - costo;

    return presupuestoDisponible >= reserva &&
        calificacion <= 100 + incremento;
}

const autorizado: boolean = puedeInscribirse(7000, 3000, 1000, 90, 5);

console.log(`¿Puede inscribirse al curso? ${autorizado ? "Si" : "No"}`);


function calcularBalance(
    ingresos: number, gastos: number, meses: number
): {
    balancePorMes: number;
    balanceTotal: number;
    superavit: boolean;
    observacion: string;
} {
    const balancePorMesCalculado: number = ingresos - gastos;
    const balanceTotal: number = balancePorMesCalculado * meses;
    const superavit: boolean = ingresos > gastos;

    return {
        balancePorMes: balancePorMesCalculado,
        balanceTotal,
        superavit,
        observacion: superavit
            ? "Superavit de ingresos"
            : "Deficit de ingresos"
    };
}

const balance = calcularBalance(1000, 800, 24);

console.log(balance);
console.log(`Balance por mes: ${balance.balancePorMes}`);
console.log(`Balance total en 24 meses: ${balance.balanceTotal}`);
console.log(`Superavit: ${balance.superavit ? "Si" : "No"}`);


interface EstadoCurso {
    presupuesto: number;
    costo: number;
    reserva: number;
    calificacion: number;
    incremento: number;
}

function evaluarEstadoCurso(estado: EstadoCurso): string {
    const presupuestoDisponible: number = estado.presupuesto - estado.costo;

    if (presupuestoDisponible < estado.reserva) {
        return "Alerta de presupuesto";
    } else if (estado.calificacion > 100 + estado.incremento) {
        return "Alerta de calificacion";
    } else {
        return "Inscripcion autorizada";
    }
}

const estadoCurso: EstadoCurso = {
    presupuesto: 7000,
    costo: 3000,
    reserva: 1000,
    calificacion: 90,
    incremento: 5
};

const resultadoEvaluacion: string = evaluarEstadoCurso(estadoCurso);

console.log(`Resultado de la evaluación del curso: ${resultadoEvaluacion}`);