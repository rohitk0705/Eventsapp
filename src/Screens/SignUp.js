import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableWithoutFeedback,
    Keyboard,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { LinearGradient } from "expo-linear-gradient";
import {
    signupUser,
    isApiConfigured,
    API_NOT_CONFIGURED_MESSAGE,
} from "../Api/Api";

export default function SignUp({ navigation }) {
    const [name, setName] = useState("");
    const [role, setRole] = useState("user");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const normalizeMessage = (value, fallback) => {
        const text = value?.toString?.().trim?.() || "";
        if (!text || text.toLowerCase() === "undefined" || text.toLowerCase() === "null") {
            return fallback;
        }
        return text;
    };

    const handleSignup = async () => {
        if (!name || !email || !password) {
            alert("Please fill all required fields");
            return;
        }

        if (!isApiConfigured) {
            alert(API_NOT_CONFIGURED_MESSAGE);
            return;
        }

        try {
            const data = await signupUser({
                userId: "U" + Date.now(),
                name,
                role,
                email: email.trim().toLowerCase(),
                password,
            });

            const isSuccess =
                data?.status === "success" ||
                data?.success === true ||
                data?.result === "success";

            if (isSuccess) {
                alert("Signup Successful!");
                navigation.navigate("Login");
            } else {
                alert(normalizeMessage(data?.message || data?.error, "Signup failed"));
            }

        } catch (error) {
            console.log(error);
            alert(normalizeMessage(error?.message, "Signup failed"));
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                >
                    <LinearGradient
                        colors={["#0F2027", "#203A43", "#2C5364"]}
                        style={styles.container}
                    >
                        <View style={styles.card}>

                            <Text style={styles.title}>SignUp</Text>

                            <TextInput
                                placeholder="Full Name"
                                placeholderTextColor="#aaa"
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                            />

                            <View style={styles.pickerContainer}>
                                <Picker
                                    selectedValue={role}
                                    dropdownIconColor="#fff"
                                    style={{ color: "#fff" }}
                                    onValueChange={(itemValue) => setRole(itemValue)}
                                >
                                    <Picker.Item label="User" value="user" />
                                    <Picker.Item label="Admin" value="admin" />
                                </Picker>
                            </View>

                            <TextInput
                                placeholder="Email"
                                placeholderTextColor="#aaa"
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                            />

                            <TextInput
                                placeholder="Password"
                                placeholderTextColor="#aaa"
                                style={styles.input}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />

                            <TouchableOpacity onPress={handleSignup} activeOpacity={0.85}>
                                <LinearGradient
                                    colors={["#EA4335", "#FBBC05", "#34A853", "#4285F4"]}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.button}
                                >
                                    <Text style={styles.buttonText}>Create Account</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => navigation?.navigate("Login")}>
                                <Text style={styles.link}>
                                    Already have an account? Login
                                </Text>
                            </TouchableOpacity>

                        </View>
                    </LinearGradient>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 25,
    },

    card: {
        backgroundColor: "rgba(255,255,255,0.05)",
        padding: 25,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 30,
        textAlign: "center",
        color: "#fff",
        letterSpacing: 1,
    },

    input: {
        backgroundColor: "rgba(255,255,255,0.08)",
        padding: 14,
        borderRadius: 12,
        marginBottom: 15,
        color: "#fff",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
    },

    pickerContainer: {
        backgroundColor: "rgba(255,255,255,0.08)",
        borderRadius: 12,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
        overflow: "hidden",
    },

    button: {
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 10,
        shadowColor: "#4285F4",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.6,
        shadowRadius: 10,
        elevation: 8,
    },

    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
        letterSpacing: 1,
    },

    link: {
        marginTop: 20,
        textAlign: "center",
        color: "#FFD54F",
    },
});