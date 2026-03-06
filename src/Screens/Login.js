import React, { useState } from "react";
import {
    getUsers,
    isApiConfigured,
    API_NOT_CONFIGURED_MESSAGE,
} from "../Api/Api";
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

export default function Login({ navigation }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("user");

    const handleLogin = async () => {
        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        if (!isApiConfigured) {
            alert(API_NOT_CONFIGURED_MESSAGE);
            return;
        }

        try {
            const users = await getUsers();
            console.log("Users from backend:", users);
            console.log("Entered email:", email);

            // Find user with matching email
            const foundUser = users.find(user =>
                user.email?.toString().trim().toLowerCase() ===
                email?.toString().trim().toLowerCase()
            );

            if (!foundUser) {
                alert("User not found");
                return;
            }

            console.log("DB Role:", `"${foundUser.role}"`);
            console.log("Selected Role:", `"${role}"`);

            if (foundUser.password?.toString().trim() !== password.toString().trim()) {
                alert("Incorrect password");
                return;
            }

            if (foundUser.role?.toString().trim() !== role.toString().trim()) {
                alert("Role mismatch");
                return;
            }

            // SUCCESS LOGIN
            if (role === "user") {
                navigation.navigate("Student", { user: foundUser });
            } else {
                navigation.navigate("Admin", { user: foundUser });
            }

        } catch (error) {
            console.log(error);
            alert(error.message || "Something went wrong");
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

                            <Text style={styles.title}> Login</Text>

                            <TextInput
                                placeholder="Email"
                                placeholderTextColor="#aaa"
                                style={styles.input}
                                value={email}
                                onChangeText={(text) => (setEmail(text.trim()))}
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

                            <View style={styles.pickerContainer}>
                                <Picker
                                    selectedValue={role}
                                    dropdownIconColor="#fff"
                                    style={{ color: "#fff" }}
                                    onValueChange={(itemValue) => setRole(itemValue)}
                                >
                                    <Picker.Item label="Student" value="user" />
                                    <Picker.Item label="Admin" value="admin" />
                                </Picker>
                            </View>

                            <TouchableOpacity onPress={handleLogin} activeOpacity={0.8}>
                                <LinearGradient
                                    colors={["#4285F4", "#34A853"]}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.button}
                                >
                                    <Text style={styles.buttonText}>Login</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => navigation?.navigate("Signup")}>
                                <Text style={styles.link}>
                                    Don't have an account? Sign Up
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
        backdropFilter: "blur(10px)",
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
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
        overflow: "hidden",
    },

    button: {
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        shadowColor: "#4285F4",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.5,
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