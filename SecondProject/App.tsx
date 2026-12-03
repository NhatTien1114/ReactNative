import React from 'react';
import { Button, StyleSheet, View } from 'react-native';
import container from './src/dependencies/dependencies';
import UserService from './src/services/UserService';
import { PostClient } from './src/networking/post/PostClient';

function App(): React.JSX.Element {
  const userService = container.get<UserService>("UserService");
  const postClient = container.get<PostClient>("PostClient");
  return (
    <View style={styles.screen}>
      <Button
        title="Click Me"
        onPress={() => {
          postClient.fetchPost().then(post => {
            post.forEach(e => {
              console.log(e.title);
            })
          })
        }}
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

export default App;
