import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native'
import React from 'react'
import ScreenWrapper from '../../components/screenWrapper'
import { styles } from './styles'
import { appStrings } from '../../utils/appStrings'
import TextInputComponent from '../../components/textInput'
import SignInSeparator from '../../components/seperator'
import SignInOption from '../../components/signInOption'
import { optionLink } from '../../utils/dummy'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../../redux/auth/authThunk'
import { useNavigation } from '@react-navigation/native'
import { setUserData, setUserToken } from '../../services/authHelper'

const LoginScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const [email, setEmail] = React.useState<string>('testpracticaluser001@mailinator.com');
  const [password, setPassword] = React.useState<string>('Test@123');
  const { loading, error, token } = useSelector((state: any) => state.auth);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {
      const resultAction = await dispatch(loginUser({ email, password }) as any);
      if (loginUser.fulfilled.match(resultAction)) {
        // console.log("Login Result: ", resultAction?.payload);
        Alert.alert("Success", "Login Successful");
        await setUserData(resultAction?.payload?.user);
        await setUserToken(resultAction?.payload?.token);
        // Login success, navigate to events screen
        navigation.replace(appStrings.BOTTOM_TABS);
      } else {
        Alert.alert("Login Failed", resultAction.payload || "Something went wrong");
      }
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  }

  return (
    <ScreenWrapper>
      <View style={styles.mainContainer} >
        <ScrollView style={{flexGrow: 1}} showsVerticalScrollIndicator={false} >
          <View style={styles.topContainer} >
            <Text style={styles.title} >
              {appStrings.APP_NAME}
            </Text>
          </View>
          <View style={styles.contentContainer} >

            <TextInputComponent
              title="Email"
              value={email}
              setValue={setEmail}
              placeholder="email@email.com"
              keyType="email-address"
              secureTextEntry={false}
              inputMode="email"
            />
            <TextInputComponent
              title="Password"
              value={password}
              setValue={setPassword}
              placeholder="Password"
              keyType="default"
              secureTextEntry={true}
              inputMode="text"
              password
            />

            <TouchableOpacity onPress={handleLogin} style={styles.signInButton}>
              {
                loading ? 
                <ActivityIndicator color='white' size="small" /> :
                <Text style={styles.signInButtonText}>
                  Sign In
                </Text>
              }
            </TouchableOpacity>

            <Text onPress={() => { }} style={styles.dontHaveAccountText}>
              {appStrings.DONT_HAVE_ACCOUNT}
            </Text>

            <SignInSeparator />

            <View style={styles.optionContainer} >
              {
                optionLink.map((item, index) => (
                  <SignInOption key={index} url={item} />
                ))
              }
            </View>

            <Text style={styles.enterAsGuestText}>{appStrings.ENTER_AS_GUEST}</Text>
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  )
}

export default LoginScreen