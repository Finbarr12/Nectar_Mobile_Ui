import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";

const WelcomeScreen = () => {
  const navigation = useNavigation();
  return (
    <ImageBackground
      source={require("../assets/seller_nectar.png")}
      style={styles.imageBg}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.infoSide}>
          <Image source={require("../assets/nectar_logo.png")} />
          <Text style={styles.welcomeText}>Welcome {"\n"} to Our Store</Text>
          <Text style={styles.subText}>
            Get your groceries as fast as one hour
          </Text>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate("AddMobileInfo")}
          >
            <Text style={styles.btnText}>Get started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  imageBg: {
    flex: 1,
  },
  overlay: {
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.2)",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  infoSide: {
    width: "85%",
    minHeight: 200,
    // backgroundColor: "white",
    marginBottom: 80,
    display: "flex",
    alignItems: "center",
  },

  welcomeText: {
    color: "white",
    fontSize: 48,
    fontWeight: 400,
    marginTop: 15,
    textAlign: "center",
  },

  subText: {
    color: "#e3e3e3ff",
    fontSize: 16,
    marginTop: 10,
  },

  btn: {
    backgroundColor: "#53b175",
    width: "100%",
    height: 60,
    borderRadius: 10,
    marginTop: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  btnText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
