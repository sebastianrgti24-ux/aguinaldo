function calcularAguinaldo() {
    const nombre = document.getElementById("nombre").value;
    const sueldo = parseFloat(document.getElementById("sueldo").value) || 0;
    const meses = parseInt(document.getElementById("meses").value) || 0;

    // Calcular aguinaldo
    //reondea hacia el año completo 
    const anios = Math.floor(meses / 12);
    const sobrantes = meses % 12;
    //let sirve para que la variable cambie la multiplicarse por 2000
    extras = anios * 2000;
    if (extras > 10000) {
        extras = 10000; // límite de 10,000
    }

    const extrasMeses = sobrantes * 100;
    const aguinaldo = extras + extrasMeses;

    // Total a pagar
    const total = sueldo + aguinaldo;

    // Mostrar resultado
    document.getElementById("resultado").innerHTML = `
        <h3>Resultados:</h3>
        <p><strong>Empleado:</strong> ${nombre}</p>
        <p><strong>Aguinaldo:</strong> $${aguinaldo}</p>
        <p><strong>Total a pagar en diciembre:</strong> $${total}</p>
    `;
}
