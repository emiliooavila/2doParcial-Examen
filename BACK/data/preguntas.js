module.exports = [
    {
        id: 1,
        pregunta: "¿Cuál es la diferencia entre una lista (list) y una tupla (tuple) en Python?",
        opciones: [
            "a)Las listas son mutables, las tuplas no",
            "b)Las tuplas son más rápidas que las listas",
            "c)Ambas son iguales",
            "d)a) y b) son correctas"
        ],
        correct: "a) y b) son correctas"
    },
    {
        id: 2,
        pregunta: "¿Qué imprimiría el siguiente código?\n\nx = 3\ny = 2\nprint(x ** y // y)",
        opciones: ["4.5", "9", "4", "6"],
        correct: "4"
    },
    {
        id: 3,
        pregunta: "¿Cuál de las siguientes estructuras en Python almacena pares clave-valor?",
        opciones: [
            "list",
            "tuple",
            "set",
            "dict"
        ],
        correct: "dict"
    },
    {
        id: 4,
        pregunta: "¿Qué hace la función zip() en Python?",
        opciones: [
            "Combina elementos de varios iterables en tuplas",
            "Ordena listas en orden ascendente",
            "Crea una copia de seguridad del programa",
            "Convierte cadenas en listas"
        ],
        correct: "Combina elementos de varios iterables en tuplas"
    },
    {
        id: 5,
        pregunta: "¿Qué mostrará este fragmento de código?\n\ndef f(a, b=2, c=3):\n    return a + b * c\nprint(f(2, c=4))",
        opciones: ["10", "14", "16", "Error por argumentos"],
        correct: "10"
    },
    {
        id: 6,
        pregunta: "¿Qué imprime el siguiente código?\\n\\nx = [1, 2, 3]\\nprint(x[1])",
        opciones: [
            "1",
            "2",
            "3",
            "Error de índice"
        ],
        correct: "2"
    },
    {
        id: 7,
        pregunta: "¿Qué imprime el siguiente código?\n\nfor i in range(2, 7, 2):\n    print(i, end=' ')",
        opciones: [
            "2 3 4 5 6",
            "2 4 6",
            "2 5",
            "3 6"
        ],
        correct: "2 4 6"
    },
    {
        id: 8,
        pregunta: "¿Qué palabra clave se usa para manejar excepciones en Python?",
        opciones: ["throw", "try", "catch", "handle"],
        correct: "try"
    },
    {
        id: 9,
        pregunta: "En Python, ¿qué representa self dentro de una clase?",
        opciones: [
            "Una variable global",
            "Una referencia al objeto actual",
            "El nombre del módulo actual",
            "Un argumento opcional"
        ],
        correct: "Una referencia al objeto actual"
    },
    {
        id: 10,
        pregunta: "¿Cuál es el resultado del siguiente código?\n\nclass A:\n    x = 5\na1 = A()\na2 = A()\na1.x = 10\nprint(a2.x)",
        opciones: ["10", "5", "Error", "None"],
        correct: "5"
    },
    {
        id: 11,
        pregunta: "¿Qué es la herencia múltiple en Python?",
        opciones: [
            "Cuando una clase hereda de más de una clase base",
            "Cuando una clase se crea a partir de otra",
            "Cuando una clase hereda métodos estáticos",
            "No es posible en Python"
        ],
        correct: "Cuando una clase hereda de más de una clase base"
    },
    {
        id: 12,
        pregunta: "¿Cuál de las siguientes formas abre un archivo en modo de escritura binaria?",
        opciones: [
            "open('archivo.txt', 'r')",
            "open('archivo.txt', 'wb')",
            "open('archivo.txt', 'bw')",
            "open('archivo.txt', 'w+')"
        ],
        correct: "open('archivo.txt', 'wb')"
    },
    {
        id: 13,
        pregunta: "Si se ejecuta el siguiente código:\n\nimport math\nprint(math.floor(3.7))",
        opciones: ["3", "4", "3.0", "Error"],
        correct: "3"
    },
    {
        id: 14,
        pregunta: "Si tienes el archivo utilidades.py con una función suma(), ¿cómo la importas correctamente?",
        opciones: [
            "import utilidades.suma()",
            "from utilidades import suma",
            "include suma from utilidades",
            "load utilidades suma"
        ],
        correct: "from utilidades import suma"
    },
    {
        id: 15,
        pregunta: "¿Qué mostrará este código?\n\nnums = [1, 2, 3]\nprint([n**2 for n in nums if n > 1])",
        opciones: [
            "[1, 4, 9]",
            "[4, 9]",
            "[1, 9]",
            "[2, 3]"
        ],
        correct: "[4, 9]"
    },
    {
        id: 16,
        pregunta: "¿Qué función de Python se usa para verificar si un objeto es iterable?",
        opciones: [
            "iter()",
            "next()",
            "hasattr(obj, '_iter_')",
            "callable(obj)"
        ],
        correct: "hasattr(obj, '_iter_')"
    }
];