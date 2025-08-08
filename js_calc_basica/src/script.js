/**
 * Clase Calculadora - Maneja la lógica y operaciones de una calculadora básica
 */
class Calculadora {
    /**
     * Constructor de la clase Calculadora
     * @param {HTMLElement} valorPrevioTextElement - Elemento HTML que muestra el valor previo
     * @param {HTMLElement} valorActualTextElement - Elemento HTML que muestra el valor actual
     */
    constructor(valorPrevioTextElement, valorActualTextElement) {
        // Almacena referencias a los elementos del DOM para mostrar los valores
        this.valorPrevioTextElement = valorPrevioTextElement
        this.valorActualTextElement = valorActualTextElement
        // Inicializa la calculadora limpiando todos los valores
        this.borrarTodo()
        this.igual = false 
    }

    /**
     * Limpia todos los valores de la calculadora, resetea a estado inicial
     */
    borrarTodo() {
        this.valorActual = ''      // Valor que se está ingresando actualmente
        this.valorPrevio = ''      // Valor que se usará para la operación
        this.operacion = undefined // Tipo de operación seleccionada (+, -, x, ÷)
    }

    /**
     * Elimina el último dígito del valor actual
     */
    borrar() {
        // Convierte a string y remueve el último carácter usando slice
        this.valorActual = this.valorActual.toString().slice(0, -1)
    }

    /**
     * Agrega un número (dígito) al valor actual que se está ingresando
     * @param {string} numero - El dígito o punto decimal a agregar
     */
    agregarNumero(numero) {
        if (this.igual) {
        this.valorActual = ''
        if (this.operacion === undefined) {
            this.valorPrevio = ''
        }
        this.igual = false
        }
        // Evita agregar múltiples puntos decimales
        if (numero === '.' && this.valorActual.includes('.')) return
        // Concatena el nuevo número al valor actual
        this.valorActual = this.valorActual.toString() + numero.toString()
        
    }

    /**
     * Selecciona la operación matemática a realizar
     * @param {string} operacion - El símbolo de la operación (+, -, x, ÷)
     */
    elejirOperacion(operacion) {
        // No hacer nada si no hay valor actual ingresado
        if (this.valorActual === '') return
        // Si ya hay un valor previo, calcular el resultado de la operación anterior
        if (this.valorPrevio !== '' && !this.igual) {
            this.calcular()
        }
        // Almacena la operación seleccionada
        this.operacion = operacion
        if (this.valorPrevio !== '' && !this.igual) {
        this.valorPrevio = `${this.valorPrevio} ${this.obtenerNumero(this.valorActual)} ${operacion}`
        } else {
        this.valorPrevio = `${this.obtenerNumero(this.valorActual)} ${operacion}`
        }
        // Limpia el valor actual para ingresar el siguiente número
        this.valorActual = ''
    }

    /**
     * Realiza el cálculo matemático según la operación seleccionada
     */
    calcular() {
    let resultado

    let valor_1 
    if (this.valorPrevio.toString().includes('%')) {
        const porcentajePrevio = parseFloat(this.valorPrevio.toString().replace('%', ''));
        valor_1 = porcentajePrevio / 100;
    } else {
        valor_1 = parseFloat(this.valorPrevio);
    }
    
    let valor_2
      if (this.valorActual.toString().includes('%') && this.operacion !== undefined) {
            const porcentaje = parseFloat(this.valorActual.toString().replace('%', ''));
            if (isNaN(porcentaje)) return;

            if (!isNaN(valor_1)) {
                valor_2 = valor_1 * (porcentaje / 100);
            } else {
                valor_2 = porcentaje / 100;
            }
        } else {
            valor_2 = parseFloat(this.valorActual);
        }

        if (isNaN(valor_1) || isNaN(valor_2)) {
            if (this.valorActual.toString().includes('%') && this.valorPrevio === '') {
                resultado = parseFloat(this.valorActual.toString().replace('%', '')) / 100;
                this.valorActual = resultado;
                this.operacion = undefined;
                this.valorPrevio = '';
                return
            }
        }

    switch (this.operacion) {
        case '+':
            resultado = valor_1 + valor_2
            break
        case '-':
            resultado = valor_1 - valor_2
            break
        case 'x':
            resultado = valor_1 * valor_2
            break
        case '÷':
            resultado = valor_1 / valor_2
            break
        default:
            if (!isNaN(valor_2) && !this.valorActual.toString().includes('%')) {
                    this.valorActual = valor_2;
                }
            return
    }
    this.valorActual = resultado
    if (this.operacion !== undefined) {
        this.valorPrevio = `${this.valorPrevio} ${this.obtenerNumero(valor_2)}` 
    }
    this.operacion = undefined
    this.igual = true
}
    /**
     * Formatea un número para mostrarlo en pantalla con separadores de miles
     * @param {number} numero - El número a formatear
     * @returns {string} - El número formateado como string
     */
    obtenerNumero(numero) {
        if (typeof numero === 'string' && numero.includes('%')) {
        return numero
        }   
        const cadena = numero.toString()
        // Separa la parte entera de la decimal
        const enteros = parseFloat(cadena.split('.')[0])
        const decimales = cadena.split('.')[1]
        let mostrarEnteros
        
        // Si la parte entera no es un número válido, mostrar vacío
        if (isNaN(enteros)) {
            mostrarEnteros = ''
        } else {
            // Formatea los enteros con separadores de miles
            mostrarEnteros = enteros.toLocaleString('en', { maximumFractionDigits: 0 })
        }

        // Si hay decimales, los agrega al número formateado
        if (decimales != null) {
            return `${mostrarEnteros}.${decimales}`
        } else {
            return mostrarEnteros
        }
    }

    /**
     * Actualiza la pantalla de la calculadora con los valores actuales
     */
    actualizarPantalla() {
        // Muestra el valor actual formateado en el display principal
        this.valorActualTextElement.innerText = this.obtenerNumero(this.valorActual)
        // Si hay una operación seleccionada, muestra el valor previo y la operación
        this.valorPrevioTextElement.innerText = this.valorPrevio
        this.valorActualTextElement.scrollLeft = this.valorActualTextElement.scrollWidth
    }
    
    porcentaje() {
    if (this.valorActual === '' || this.valorActual.includes('%')) return
    this.valorActual = this.valorActual + '%';
    }
}

/*
 * SECCIÓN DE INICIALIZACIÓN Y CONFIGURACIÓN DEL DOM
 * Esta sección maneja la captura de elementos DOM y la configuración inicial
 */

// Captura de elementos de botones numéricos (0-9 y punto decimal)
const numeroButtons = document.querySelectorAll('[data-numero]')
// Captura de elementos de botones de operaciones (+, -, x, ÷)
const operacionButtons = document.querySelectorAll('[data-operacion]')
// Captura del botón igual (=) para ejecutar cálculos
const igualButton = document.querySelector('[data-igual]')
// Captura del botón de porcentaje (%) - funcionalidad pendiente
const porcentajeButton = document.querySelector('[data-porcentaje]')
// Captura del botón para borrar último dígito (backspace)
const borrarButton = document.querySelector('[data-borrar]')
// Captura del botón para limpiar toda la calculadora (clear)
const borrarTodoButton = document.querySelector('[data-borrar-todo]')
// Captura del elemento que muestra el valor previo/operación en pantalla
const valorPrevioTextElement = document.querySelector('[data-valor-previo]')
// Captura del elemento que muestra el valor actual en pantalla
const valorActualTextElement = document.querySelector('[data-valor-actual]')

// Instancia principal de la calculadora con referencias a los elementos de display
const calculator = new Calculadora(valorPrevioTextElement, valorActualTextElement)

/*
 * CONFIGURACIÓN DE EVENT LISTENERS
 * Esta sección asigna eventos de click a cada tipo de botón
 */

// Asigna evento click a cada botón numérico
// Cuando se presiona un botón numérico, agrega ese número al valor actual y actualiza la pantalla
numeroButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.agregarNumero(button.innerText)
        calculator.actualizarPantalla()
    })
})

// Asigna evento click a cada botón de operación
// Cuando se presiona una operación (+, -, x, ÷), selecciona esa operación y actualiza la pantalla
operacionButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.elejirOperacion(button.innerText)
        calculator.actualizarPantalla()
    })
})

// Evento para el botón igual (=)
// Ejecuta el cálculo de la operación pendiente y muestra el resultado
igualButton.addEventListener('click', _button => {
    calculator.calcular()
    calculator.actualizarPantalla()
})

// Evento para el botón de borrar todo (AC/Clear)
// Limpia completamente la calculadora y vuelve al estado inicial
borrarTodoButton.addEventListener('click', _button => {
    calculator.borrarTodo()
    calculator.actualizarPantalla()
})

// Evento para el botón de borrar (DEL/Backspace)
// Elimina el último dígito ingresado del valor actual
borrarButton.addEventListener('click', _button => {
    calculator.borrar()
    calculator.actualizarPantalla()
})

porcentajeButton.addEventListener('click', () => {
    calculator.porcentaje();
    calculator.actualizarPantalla();
})


/*Laboratorio:
1. Arreglar bug que limite los numeros en pantalla
2. Funcionabilidad de boton de porcentaje
3. Si lo que se presiona despues de igual es un numero entonces que borre el resultado anterior e inicie una nueva operacion
4. Muestre la operacion completa en el display superior
*/