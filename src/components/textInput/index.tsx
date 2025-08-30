import { InputModeOptions, KeyboardType, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { COLORS } from '../../utils/colors'
import { fonts, height, width } from '../../utils/misc'

type TextInputComponentProps = {
    title: string;
    value: string;
    setValue: (text: string) => void;
    placeholder: string;
    keyType: KeyboardType;
    secureTextEntry: boolean;
    inputMode: InputModeOptions;
    password?: boolean;
}

const TextInputComponent = ({ title, value, setValue, placeholder, keyType, secureTextEntry, inputMode, password }: TextInputComponentProps) => {
    return (
        <View style={styles.container} >
            <Text style={styles.title} >{title}</Text>
            
            <TextInput
                value={value}
                onChangeText={setValue}
                style={styles.input}
                placeholder={placeholder}
                keyboardType={keyType}
                secureTextEntry={secureTextEntry}
                inputMode={inputMode}
                placeholderTextColor={COLORS.grey828}
            />
            {password && (
                <Text onPress={() => {}} style={styles.passwordHint}>
                    Forgot Password?
                </Text>
            )}
        </View>
    )
}

export default TextInputComponent

const styles = StyleSheet.create({
    container: {
        marginBottom: height * 0.02,
    },
    title: {
        fontSize: 18,
        color: COLORS.black333,
        fontFamily: fonts.RobotoRegular
    },
    input: {
        height: 40,
        borderRadius: 5,
        paddingHorizontal: width * 0.03,
        marginTop: height * 0.012,
        fontSize: 16,
        color: COLORS.black333,
        fontFamily: fonts.RobotoRegular,
        backgroundColor: COLORS.white,

        // Shadow for iOS
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 3,

        // Shadow for Android
        elevation: 4, // height-based shadow
    },
    passwordHint: {
        fontSize: 12,
        textAlign: 'right',
        color: COLORS.grey828,
        marginTop: height * 0.005,
        fontFamily: fonts.RobotoRegular,
    },
})