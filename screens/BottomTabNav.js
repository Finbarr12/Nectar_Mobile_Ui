import { View, Text, Image } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./HomeScreen";
import ExploreTab from "./ExploreTab";
import CartTab from "./CartTab";
import FavouriteTab from "./FavouriteTab";
import AccountTab from "./AccountTab";

const BottomTabNav = () => {
  const Tab = createBottomTabNavigator();

  let shop_cl = "../assets/shop-icon-colored.png";
  let shop_ol = "../assets/shop-outlined.png";
  let explore_cl = "../assets/explore-colored.png";
  let explore_ol = "../assets/explore-outlined.png";
  let cart_cl = "../assets/cart-colored.png";
  let cart_ol = "../assets/cart-outlined.png";
  let favourite_cl = "../assets/favourite-colored.png";
  let favourite_ol = "../assets/favourite-outlined.png";
  let account_cl = "../assets/account-colored.png";
  let account_ol = "../assets/account-outlined.png";
  return (
    <Tab.Navigator
      initialRouteName="Shop"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === "Shop") {
            return focused ? (
              <Image source={require(`${shop_cl}`)} style={{ marginTop: 20 }} />
            ) : (
              <Image source={require(`${shop_ol}`)} style={{ marginTop: 20 }} />
            );
          } else if (route.name === "Explore") {
            return focused ? (
              <Image
                source={require(`${explore_cl}`)}
                style={{ marginTop: 20 }}
              />
            ) : (
              <Image
                source={require(`${explore_ol}`)}
                style={{ marginTop: 20 }}
              />
            );
          } else if (route.name === "Cart") {
            return focused ? (
              <Image source={require(`${cart_cl}`)} style={{ marginTop: 20 }} />
            ) : (
              <Image source={require(`${cart_ol}`)} style={{ marginTop: 20 }} />
            );
          } else if (route.name === "Favourite") {
            return focused ? (
              <Image
                source={require(`${favourite_cl}`)}
                style={{ marginTop: 20 }}
              />
            ) : (
              <Image
                source={require(`${favourite_ol}`)}
                style={{ marginTop: 20 }}
              />
            );
          } else if (route.name === "Account") {
            return focused ? (
              <Image
                source={require(`${account_cl}`)}
                style={{ marginTop: 20 }}
              />
            ) : (
              <Image
                source={require(`${account_ol}`)}
                style={{ marginTop: 20 }}
              />
            );
          }
        },

        headerShown: false,
        tabBarActiveTintColor: "#53B175",
        tabBarLabelStyle: {
          fontSize: 13,
          marginTop: 10,
        },
        tabBarStyle: {
          height: 130,
        },
      })}
    >
      <Tab.Screen name="Shop" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreTab} />
      <Tab.Screen name="Cart" component={CartTab} />
      <Tab.Screen name="Favourite" component={FavouriteTab} />
      <Tab.Screen name="Account" component={AccountTab} />
    </Tab.Navigator>
  );
};

export default BottomTabNav;
