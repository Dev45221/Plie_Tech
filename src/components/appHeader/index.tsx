import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { fonts, height, width } from '../../utils/misc'
import { COLORS } from '../../utils/colors'

const AppHeader = () => {
  return (
    <View style={styles.container} >
      <Text style={styles.nameText} >Hello Renzo!</Text>
      <Text style={styles.descriptionText} >Are you ready to dance?</Text>
    </View>
  )
}

export default AppHeader

const styles = StyleSheet.create({
    container: {
        width: width,
        paddingVertical: height * 0.02,
        backgroundColor: COLORS.white,
        paddingHorizontal: width * 0.1,
    },
    nameText: {
        fontSize: 26,
        color: COLORS.black0F0,
        fontFamily: fonts.GothicA1SemiBold,
    },
    descriptionText: {
        fontSize: 16,
        color: COLORS.grey828,
        fontFamily: fonts.GothicA1Regular,
    }
})