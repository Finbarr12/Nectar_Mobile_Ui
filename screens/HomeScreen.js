import { View, Text, SafeAreaView } from "react-native";
import React from "react";

const HomeScreen = ({ route }) => {

  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      <Text>HomeScreen</Text>
      {/* <Text>Welcome, {username}!</Text>
      <Text>Your ID is: {id}</Text>
      <Text>Your Class is: {className}</Text> */}
    </SafeAreaView>
  );
};

export default HomeScreen;
