import { useEffect, useState } from 'react';
import { Post } from '../../model/Post';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import container from '../../dependencies/dependencies';
import { PostClient } from '../../networking/post/PostClient';

const initPost: Post[] = [];

const UseEffectExample = () => {
    const postService = container.get<PostClient>('PostClient');
    const [reload, setReload] = useState(0);
    const [posts, setPosts] = useState(initPost);
    useEffect(() => {
        console.log("===> Reload");
        postService.fetchPost().then(post => {
            setPosts(post);
        });
    }, [reload, postService]);

    return (
        <View style={styles.screen}>
            <Button title="Reload" onPress={() => setReload(reload + 1)} />
            <FlatList data={posts} renderItem={renderPost} />
        </View>
    );
};

const renderPost: ListRenderItem<Post> = ({ item: post }) => (
    <View style={styles.post}>
        <Text>{post.title}</Text>
    </View>
);

const styles = StyleSheet.create({
    post: {
        padding: 20,
        marginTop: 50,
        borderBottomWidth: 1,
        borderBottomColor: 'gray',
    },
    screen: {
        flex: 1,
        paddingTop: 50,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
});

export default UseEffectExample;
