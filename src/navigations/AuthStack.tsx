import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { appStrings } from '../utils/appStrings'
import SearchScreen from '../stackScreens/screens/events'
import LoginScreen from '../stackScreens/authScreens/login'
import BottomTabs from './BottomTabs'
import ScreenWrapper from '../components/screenWrapper'

const Stack = createNativeStackNavigator()
const AuthStack = () => {
  return (
    <ScreenWrapper>
      <Stack.Navigator initialRouteName={appStrings.LOGIN} screenOptions={{headerShown: false}} >
        <Stack.Screen component={LoginScreen} name={appStrings.LOGIN} />
        <Stack.Screen component={SearchScreen} name={appStrings.SEARCH} />
        <Stack.Screen component={BottomTabs} name={appStrings.BOTTOM_TABS} />
      </Stack.Navigator>
    </ScreenWrapper>
  )
}

export default AuthStack