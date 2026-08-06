// Calcular promedio de 3 notas ingresadas por el usuario.
let suma = 0; 
let i = 1; // Empezamos en 1 para mostrar "nota 1", "nota 2" y "nota 3".

// El bucle se ejecuta 3 veces
while (i <= 3) { 
    let nota = prompt("Ingrese la nota " + i + ": ");
    suma = suma + parseFloat(nota); // parsaeFloat, para ver decimales y no solo enteros.
    i++; // Aqui suma 1 + siguiente nota)
}

let promedio = suma / 3; 

if (promedio >= 7) { 
   console.log("El alumno aprobó con un promedio de: " + promedio);
   alert("El alumno aprobó con un promedio de: " + promedio); 
} else { 
    console.log("El alumno reprobó con un promedio de: " + promedio);
    alert("El alumno reprobó con un promedio de: " + promedio); 
}
