import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { appStrings } from '../../utils/appStrings'
import { fonts, height, width } from '../../utils/misc'
import { COLORS } from '../../utils/colors'

const SignInSeparator = () => {
    return (
        <View style={styles.container} >
            <Text style={styles.line} />
            <Text style={styles.text}>{appStrings.OR_SIGN_IN}</Text>
            <Text style={styles.line} />
        </View>
    )
}

export default SignInSeparator

const styles = StyleSheet.create({
    container: {
        gap: width * 0.02,
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: height * 0.05
    },
    line: {
        width: width * 0.3,
        height: 1,
        backgroundColor: 'black',
        marginVertical: 5
    },
    text: {
        fontSize: 12,
        color: COLORS.grey4F4,
        fontFamily: fonts.RobotoRegular,
        textAlign: 'center',
        marginVertical: 5
    }
})