import operator

OPERACIONES = {
    "+": operator.add,
    "-": operator.sub,
    "*": operator.mul,
    "/": operator.truediv,
}


def calcular(numero1, numero2, operacion):
    if operacion not in OPERACIONES:
        raise ValueError("Operación no válida")
    if operacion == "/" and numero2 == 0:
        raise ZeroDivisionError("No se puede dividir entre cero")
    return OPERACIONES[operacion](numero1, numero2)


def solicitar_numero(mensaje):
    while True:
        try:
            return float(input(mensaje))
        except ValueError:
            print("Error: ingresa un número válido.")


def main():
    print("Calculadora")
    print("Operaciones: +, -, *, /")

    while True:
        numero1 = solicitar_numero("Primer número: ")
        operacion = input("Operación (+, -, *, /): ").strip()
        numero2 = solicitar_numero("Segundo número: ")

        try:
            resultado = calcular(numero1, numero2, operacion)
            print(f"Resultado: {resultado:g}")
        except (ValueError, ZeroDivisionError) as error:
            print(f"Error: {error}")

        if input("¿Calcular otra vez? (s/n): ").strip().lower() != "s":
            break


if __name__ == "__main__":
    main()
