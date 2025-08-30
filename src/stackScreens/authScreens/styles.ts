import { StyleSheet } from "react-native";
import { COLORS } from "../../utils/colors";
import { fonts, height, width } from "../../utils/misc";

export const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: COLORS.white
    },

    /**** LOGIN ***/
    topContainer: {
        width: width,
        height: height * 0.33,
        paddingVertical: height * 0.02,
        alignItems: 'center',
        backgroundColor: COLORS.black3366
    },
    title: {
        fontSize: 50,
        color: COLORS.black333,
        fontFamily: fonts.GothicA1Bold,
    },
    contentContainer: {
        paddingTop: width * 0.12,
        paddingHorizontal: width * 0.07
    },
    signInButton: {
        width: width * 0.24,
        height: height * 0.039,
        borderRadius: 5,
        alignSelf: 'flex-end',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: height * 0.02,
        fontFamily: fonts.RobotoMedium,
        backgroundColor: COLORS.green21D,
    },
    signInButtonText: {
        fontSize: 16,
        color: COLORS.white,
        fontFamily: fonts.RobotoMedium,
        textAlign: 'center',
    },
    dontHaveAccountText: {
        fontSize: 12,
        color: COLORS.black,
        fontFamily: fonts.RobotoRegular,
        textAlign: 'right',
        marginTop: height * 0.015
    },
    optionContainer: {
        gap: width * 0.07,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    enterAsGuestText: {
        fontSize: 12,
        color: COLORS.grey828,
        textAlign: 'right',
        marginTop: height * 0.03,
        fontFamily: fonts.RobotoRegular,
    }
})