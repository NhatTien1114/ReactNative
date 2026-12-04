import { createContext, useContext, useState } from "react";
import { StyleSheet, Text, View } from "react-native";


const UserContext = createContext();

export const UseContextExample = () => {
    const [userName, setUserName] = useState("Nhật Tiến");
    return (

        <View style={styles.screen}>
            <UserContext.Provider value={userName}>
                <Profile />
            </UserContext.Provider>
        </View >
    );
}

const Profile = () => {
    return (
        <Header />
    );
}

const Header = () => {
    return (
        <Avatar />
    );
}

const Avatar = () => {
    const userName = useContext(UserContext);
    return (

        <View>
            <Text>{userName}</Text>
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