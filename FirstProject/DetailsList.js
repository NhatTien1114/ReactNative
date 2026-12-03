import { FlatList, Text, View } from "react-native";

const data = [
    {id: '1', title: 'Item 1'},
    {id: '2', title: 'Item 2'},
    {id: '3', title: 'Item 3'},
    {id: '4', title: 'Item 4'},
    {id: '5', title: 'Item 5'},
    {id: '6', title: 'Item 6'},
]

const renderItem = ({item}) => (
        <View style={{padding: 20, marginTop: 50, borderBottomWidth: 1, borderBottomColor: 'gray'}}>
            <Text>{item.title}</Text>
        </View>
)

const DetailsList = () => {
    return (
        <FlatList 
            data={data}
            renderItem={renderItem}
        />
    );
}

export default DetailsList;
