import { NavigationContainer, TabActions } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome } from '@react-native-vector-icons/fontawesome';
import HomeTabView from './MyTabView';

function DetailsScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Details Screen</Text>
    </View>
  );
}

function HomeScreen() {
  return (
    // <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
    //   <Text>Home Screen</Text>
    // </View>
    <HomeTabView/>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  // const [todo, setTodo] = useState('');
  // const [todoList, setTodoList] = useState([]);

  // function textInputChanged(textChanged) {
  //   setTodo(textChanged);
  // }

  // function addTodo() {
  //   setTodoList((currentTodo) => [...currentTodo, todo]);
  // }

  return (
    // <View style={styles.container}>
    //   <View style={styles.inputContain}>
    //     <TextInput onChangeText={textInputChanged} style={styles.textContain} placeholder='Your todo'/>
    //     <Button onPress={addTodo} title='Add todo'/>
    //   </View>
    //   <View  style={styles.todoList}>
    //     {todoList.map((todo) => (
    //       <Text key={todo}>{todo}</Text>
    //     ))}
    //   </View>
    // </View>
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name={route.name === 'Home' ? 'home' : 'list'} color={color} size={size}/>
          ),
          tabBarActiveTintColor: 'tomato',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name='Home' component={HomeScreen}/>
        <Tab.Screen name='Details' component={DetailsScreen}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     paddingTop: 50,
//     padding: 10,
//     flex: 1
//   },
//   inputContain: {
//     flexDirection: 'row',
//     padding: 5,
//     borderColor: 'gray',
//     borderBottomWidth: 1,
//     marginBottom: 50,
//     flex: 1,
//     alignItems: 'center'
//   },
//   textContain: {
//     borderWidth: 2,
//     borderColor: 'gray',
//     width: '80%',
//     height: 40,
//     padding: 5,
//   },
//   todoList: {
//     flex: 6
//   }
// });
