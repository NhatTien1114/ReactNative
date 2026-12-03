import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react"
import { Button, Dimensions, StyleSheet, Text, View } from "react-native"
import { SceneMap, TabView } from "react-native-tab-view"

const seStorage = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
    console.log(`Data saved to AsyncStorage with key: ${key} and value: ${value}`);
  } catch (error) {
    console.error("Error saving data to AsyncStorage: ", error);
  }
}

const getStorage = async (key) => {
  try {
    let value = await AsyncStorage.getItem(key);
    console.log(`Data retrieved from AsyncStorage with key: ${key} and value: ${value}`);
  } catch (error) {
    console.error("Error retrieving data from AsyncStorage: ", error);
  }
}

const FirstRoute = () => (
    <View style={[styles.screen, { backgroundColor: 'red' }]}>
        <Button
            style={{marginBottom: 20, color: 'white'}}
            title="Save Data"
            onPress={() => seStorage('myName', 'Kevin')}
        />
    </View>
)

const SecondRoute = () => (
    <View style={[styles.screen, { backgroundColor: 'blue' }]}>
        <Button
            style={{marginBottom: 20, color: 'white'}}
            title="Get Data"
            onPress={() => getStorage('myName')}
        />
    </View>
)

const initialLayout = { width: Dimensions.get('window').width }

const HomeTabView = () => {
    const [index, setIndex] = useState(0);
    const [routes] = useState([
        { key: 'first', title: 'First' },
        { key: 'second', title: 'Second' },
    ]);
    const renderScreen = SceneMap({
        first: FirstRoute,
        second: SecondRoute
    })

    return (
        <TabView 
            navigationState={{index, routes}}
            renderScene={renderScreen}
            onIndexChange={setIndex}
            initialLayout={initialLayout}
        />
    );
}

export default HomeTabView;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    }
})
