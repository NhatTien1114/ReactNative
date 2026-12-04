import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export const UseStateExample = () => {
    const [count, setCount] = useState(0);

    return (
        <View style={styles.screen}>
            <Text>{count}</Text>
            <Button
                title="Increment"
                onPress={() => setCount(count + 1)}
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
});