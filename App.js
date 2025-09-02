import { View, Text, StyleSheet } from "react-native";
import React from "react";
import WelcomeScreen from "./screens/WelcomeScreen";

const App = () => {
  return (
    <View style={styles.mainContainer}>
      <WelcomeScreen />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    // backgroundColor: "red",
  },
});
