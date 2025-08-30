import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { fonts, height, width } from '../../../utils/misc'
import { useDispatch, useSelector } from 'react-redux';
import { getUserToken } from '../../../services/authHelper';
import { fetchEvents } from '../../../redux/event/eventThunk';
import FastImage from 'react-native-fast-image';
import { COLORS } from '../../../utils/colors';
import { toggleFavorite } from '../../../redux/fav/favSlice';
import EventComponent from '../../../components/eventComponent';

const EventScreen = () => {
  const dispatch = useDispatch();
  const { list: events, loading, error } = useSelector((state: any) => state.events);

  React.useEffect(() => {
    getUserToken().then((userToken: any) => {
      if (userToken) {
        // console.log("User Token in Event Screen: ", userToken);
        dispatch(fetchEvents(userToken) as any); // Call thunk with token
      }
    });
  }, [dispatch]);


  const favorites = useSelector((state: any) => state.favorites.items);

  const handleFavoriteToggle = (item: any) => {
    dispatch(toggleFavorite(item));
  };

  const renderItem = ({ item }: { item: any }) => (
    <EventComponent item={item} onPress={handleFavoriteToggle} />
  );

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  if (error) return <Text style={{ color: 'red' }}>{error}</Text>;

  return (
    <View style={styles.container} >
      <FlatList
        data={events}
        renderItem={renderItem}
      />
    </View>
  )
}

export default EventScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: height * 0.035,
  },
})