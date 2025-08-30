import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { height } from '../../../utils/misc';
import EventComponent from '../../../components/eventComponent';
import { toggleFavorite } from '../../../redux/fav/favSlice';

const FavouriteScreen = () => {
    const dispatch = useDispatch();
    const favorites = useSelector((state: any) => state.favorites.items);

    const handleFavoriteToggle = (item: any) => {
        dispatch(toggleFavorite(item));
    };

    const renderItem = ({ item }: { item: any }) => (
        <EventComponent item={item} onPress={handleFavoriteToggle} />
    );

    if (favorites.length === 0) {
        return (
            <View style={styles.container}>
                <Text>No favorites found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container} >
            <FlatList
                data={favorites}
                renderItem={renderItem}
            />
        </View>
    )
}

export default FavouriteScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: height * 0.035,
    },
})