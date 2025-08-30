import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FastImage from 'react-native-fast-image'
import { COLORS } from '../../utils/colors'
import { width } from '../../utils/misc'

const SignInOption = ({url}: {url: string}) => {
  return (
   
      <View style={styles.optionContainer} >
        <FastImage
          source={{ uri: url }}
          style={{ width: 24, height: 24 }}
          resizeMode={FastImage.resizeMode.contain}
        />
      </View>
  )
}

export default SignInOption

const styles = StyleSheet.create({
    optionContainer: {
        width: width * 0.14,
        height: width * 0.14,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.white,
        // Shadow for iOS
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 3,

        // Shadow for Android
        elevation: 4, // height-based shadow
    },
})