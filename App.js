import React, { useState, useMemo } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export function Calculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [op, setOp] = useState("");

    const validOps = ["+", "-", "*", "/"];

    const result = useMemo(() => {
        if (!num1 || !num2 || !validOps.includes(op)) return "";
        const a = parseFloat(num1);
        const b = parseFloat(num2);
        if (isNaN(a) || isNaN(b)) return "";

        switch (op) {
            case "+":
                return (a + b).toString();
            case "-":
                return (a - b).toString();
            case "*":
                return (a * b).toString();
            case "/":
                return b !== 0 ? (a / b).toString() : "Erro: divisão por zero";
            default:
                return "";
        }
    }, [num1, num2, op]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calculadora Simples</Text>

            <TextInput
                style={styles.input}
                placeholder="Número 1"
                keyboardType="decimal-pad"
                value={num1}
                onChangeText={setNum1}
            />

            <TextInput
                style={styles.input}
                placeholder="Operação (+, -, *, /)"
                maxLength={1}
                value={op}
                onChangeText={(text) => {
                    // Só aceitar se for operador válido
                    if (text === "" || validOps.includes(text)) {
                        setOp(text);
                    }
                }}
            />

            <TextInput
                style={styles.input}
                placeholder="Número 2"
                keyboardType="decimal-pad"
                value={num2}
                onChangeText={setNum2}
            />

            <Text style={styles.result}>Resultado: {result}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#f5f5f5",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        fontSize: 18,
        marginBottom: 12,
        backgroundColor: "#fff",
    },
    result: {
        fontSize: 22,
        fontWeight: "600",
        textAlign: "center",
        marginTop: 20,
    },
});
