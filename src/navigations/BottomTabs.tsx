import { View, Text, Image } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import SearchScreen from '../stackScreens/screens/events'
import { appStrings } from '../utils/appStrings'
import ScreenWrapper from '../components/screenWrapper'
import AppHeader from '../components/appHeader'
import { height } from '../utils/misc'
import EventsScreen from '../stackScreens/screens/events'
import FavouriteScreen from '../stackScreens/screens/favourite'

const Tab = createBottomTabNavigator()
const BottomTabs = () => {
    return (
        <ScreenWrapper>
            <AppHeader />
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarStyle: {
                        paddingTop: height * 0.01
                    },
                    tabBarIcon: ({ focused }) => {
                        let icon;

                        if (route.name === "Search")
                            icon = 'https://cdn-icons-png.flaticon.com/128/2330/2330104.png';
                        else if (route.name === "Events")
                            icon = 'https://cdn-icons-png.flaticon.com/128/12887/12887924.png';
                        else if (route.name === appStrings.FAVOURITES)
                            icon = 'https://cdn-icons-png.flaticon.com/128/1040/1040230.png';
                        else if (route.name === "Profile")
                            icon = 'https://cdn-icons-png.flaticon.com/128/17808/17808421.png';

                        return (
                            route.name === appStrings.FAVOURITES ? (
                                <Image
                                    source={require('../assets/images/heart.png')}
                                    style={{
                                        width: 24,
                                        height: 24,
                                        tintColor: focused ? "#4A90E2" : "gray", // active/inactive color
                                    }}
                                    resizeMode="contain"
                                />
                            ) :
                                <Image
                                    source={{ uri: icon }}
                                    style={{
                                        width: 24,
                                        height: 24,
                                        tintColor: focused ? "#4A90E2" : "gray", // active/inactive color
                                    }}
                                    resizeMode="contain"
                                />
                        );
                    },
                })}
                initialRouteName={appStrings.EVENTS}
            >
                <Tab.Screen component={EventsScreen} name={appStrings.SEARCH} />
                <Tab.Screen component={EventsScreen} name={appStrings.EVENTS} />
                <Tab.Screen component={FavouriteScreen} name={appStrings.FAVOURITES} />
                <Tab.Screen component={EventsScreen} name={appStrings.PROFILE} />
            </Tab.Navigator>
        </ScreenWrapper>
    )
}

export default BottomTabs