import { useRef, useState } from "react"
import { StyleSheet, Text, TextInput, View } from "react-native";

export const UseRefExample = () => {
    const count = useRef(0);
    const [inputName, setInputName] = useState("");

    const handleChangeText = (text: string) => {
        count.current = text.length === 0 ? 0 : count.current + 1;
        setInputName(text);
    };

    return (
        <View style={styles.screen}>
            <Text>{count.current}</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={inputName}
                onChangeText={handleChangeText}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        backgroundColor: "blue", width: 200, height: 50, marginTop: 20
    }
});
