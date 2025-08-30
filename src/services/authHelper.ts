import AsyncStorage from "@react-native-async-storage/async-storage";

export const setUserData = async (userData: any) => {
  try {
    await AsyncStorage.setItem("@userData", JSON.stringify(userData));
  } catch (error) {
    console.error("Error saving user data:", error);
  }
};

export const getUserData = async () => {
  try {
    const userData = await AsyncStorage.getItem("@userData");
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error("Error retrieving user data:", error);
    return null;
  }
};

export const setUserToken = async (token: string) => {
  try {
    await AsyncStorage.setItem("@userToken", token);
  } catch (error) {
    console.error("Error saving user token:", error);
  }
};

export const getUserToken = async () => {
  try {
    const token = await AsyncStorage.getItem("@userToken");
    return token;
  } catch (error) {
    console.error("Error retrieving user token:", error);
    return null;
  }
};
