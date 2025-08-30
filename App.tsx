import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Provider } from "react-redux";
import { store } from './src/redux/store/store';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './src/navigations/AuthStack';
import SplashScreen from './src/stackScreens/screens/splash';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const [splash, setSplash] = useState<boolean>(true)

  useEffect(() => {
    setTimeout(() => {
      setSplash(false)
    }, 3000);
  }, [])

  return (
    <Provider store={store} >
      <NavigationContainer>
        <SafeAreaProvider>
          <SafeAreaView style={{
            flex: 1,
            backgroundColor: 'white'
          }} edges={['top', 'bottom']}>
            {
              splash ? <SplashScreen /> : <AuthStack />
            }
          </SafeAreaView>
        </SafeAreaProvider>
      </NavigationContainer>
    </Provider>
  )
}

export default App