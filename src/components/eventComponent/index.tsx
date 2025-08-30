import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import FastImage from 'react-native-fast-image'
import { useSelector } from 'react-redux';
import { COLORS } from '../../utils/colors';
import { fonts, height, width } from '../../utils/misc';

type EventComponentProps = {
    item: any,
    onPress: (item: any) => void
}

const EventComponent = ({ item, onPress }: EventComponentProps) => {
    const favorites = useSelector((state: any) => state.favorites.items);
    return (
        <View style={styles.eventItem}>
            <FastImage
                source={{ uri: item.event_profile_img, priority: FastImage.priority.normal }}
                style={styles.imageStyle}
            />
            <View style={styles.content} >
                <Text style={styles.event_name} >
                    {item?.event_name}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} >
                    <Text style={styles.event_date} >
                        {item?.readable_from_date} {item?.readable_to_date && ` - ${item?.readable_to_date}`}
                    </Text>
                    <Text style={styles.event_location} >
                        {item?.city}, {item?.country}
                    </Text>
                </View>
                <Text style={styles.event_location} >
                    {'\u20AC'}{item?.event_price_from} - {'\u20AC'} {item?.event_price_to}
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: height * 0.008 }} >
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }} >
                        {item?.danceStyles?.map((ele: any, index: number) => (
                            <View key={index} style={styles.danceStyles} >
                                <Text style={styles.danceStyleText} >{ele?.ds_name}</Text>
                            </View>
                        ))}
                    </View>
                    <View style={{ flexDirection: 'row' }} >
                        <TouchableOpacity>
                            <FastImage
                                source={{ uri: 'https://cdn-icons-png.flaticon.com/128/4855/4855052.png', priority: FastImage.priority.normal }}
                                style={{ width: 24, height: 24 }}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => onPress(item)} >
                            {
                                favorites?.some((favItem: any) => favItem?.event_id === item?.event_id) ? (
                                    <FastImage
                                        source={{ uri: 'https://cdn-icons-png.flaticon.com/128/12376/12376070.png' }}
                                        style={{ width: 24, height: 24, marginLeft: 10 }}
                                    />
                                ) : (
                                    <FastImage
                                        source={require('../../assets/images/heart.png')}
                                        style={{ width: 24, height: 24, marginLeft: 10 }}
                                    />
                                )
                            }
                        </TouchableOpacity>
                    </View>
                </View>

                <FastImage
                    source={{ uri: 'https://cdn-icons-png.flaticon.com/128/9923/9923655.png' }}
                    style={styles.arrow}
                />

            </View>
        </View>
    )
}

export default EventComponent

const styles = StyleSheet.create({
    eventItem: {
        width: width * 0.95,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        marginVertical: height * 0.01,
        padding: height * 0.01,
        flexDirection: 'row',
        alignItems: 'center',
        gap: width * 0.018,

        // Shadow for iOS
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 3,

        // Shadow for Android
        elevation: 4, // height-based shadow
    },
    imageStyle: {
        width: 80,
        height: 80,
        borderRadius: 4,
    },
    content: {
        flex: 1,
    },
    event_name: {
        fontSize: 16,
        color: COLORS.black181,
        fontFamily: fonts.GothicA1SemiBold,
    },
    event_date: {
        fontSize: 12,
        color: COLORS.green34A,
        fontFamily: fonts.GothicA1Medium,
    },
    event_location: {
        fontSize: 11,
        color: COLORS.grey828,
        fontFamily: fonts.GothicA1Regular
    },
    danceStyles: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        backgroundColor: COLORS.greyF5F,
        paddingHorizontal: width * 0.02,
    },
    danceStyleText: {
        fontSize: 12,
        color: COLORS.black181,
        fontFamily: fonts.PoppinsMedium,
    },
    arrow: {
        width: 24,
        height: 24,
        position: 'absolute',
        top: -height * 0.01,
        right: -height * 0.005
    }
})