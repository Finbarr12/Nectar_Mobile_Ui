import { View, Text, StyleSheet } from "react-native";
import React from "react";
import WelcomeScreen from "./screens/WelcomeScreen";
import AddphoneNumber from "./screens/AddphoneNumber";
import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabNav from "./screens/BottomTabNav";

const RootStack = createNativeStackNavigator({
  initialRouteName: "Welcome",
  screenOptions: {
    headerShown: false,
  },
  screens: {
    Welcome: WelcomeScreen,
    AddMobileInfo: AddphoneNumber,
    HomeScreen: BottomTabNav,
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    // backgroundColor: "red",
  },
});
