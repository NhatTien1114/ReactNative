import { useState } from "react"
import { Dimensions, StyleSheet, Text, View } from "react-native"
import { SceneMap, TabView } from "react-native-tab-view"

const FirstRoute = () => (
    <View style={[styles.screen, { backgroundColor: 'red' }]}>
        <Text>First Route</Text>
    </View>
)

const SecondRoute = () => (
    <View style={[styles.screen, { backgroundColor: 'blue' }]}>
        <Text>Second Route</Text>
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
