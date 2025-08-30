import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLORS } from '../../utils/colors'

type ScreenWrapperProps = {
    children: any
}

const ScreenWrapper = ({ children }: ScreenWrapperProps) => {
    return (
        <View style={styles.mainContainer} >
            <StatusBar barStyle={'dark-content'} />
            {children}
        </View>
    )
}

export default ScreenWrapper

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: COLORS.white
    }
})