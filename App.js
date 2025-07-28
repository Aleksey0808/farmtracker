
import { View, Image, StyleSheet, StatusBar, AppState } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { FontProvider } from "./src/context/FontContext";
import { ChickenProvider } from "./src/context/ChickenContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import FlockScreen from "./src/screens/FlockScreen";
import ChickenInfoScreen from "./src/screens/ChickenInfoScreen";
import HealthScreens from "./src/screens/HealthScreens";
import StatsScreen from "./src/screens/StatsScreen";


const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const flock = require("./assets/tab/flock.png");
const health = require("./assets/tab/health.png");
const stats = require("./assets/tab/stats.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconOpacity = focused ? 1 : 0.6;

          if (route.name === "HomeTab") {
            icon = home;
          } else if (route.name === "Flock") {
            icon = flock;
          } else if (route.name === "Health") {
            icon = health;
          } else if (route.name === "Stats") {
            icon = stats;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { opacity: iconOpacity }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarActiveTintColor: '#FCA111', 
        tabBarInactiveTintColor: '#FFFFFF', 
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false, tabBarLabel: 'Home' }} />
      <Tab.Screen name="Flock" component={FlockScreen} options={{ headerShown: false, tabBarLabel: 'Flock' }} />
      <Tab.Screen name="Health" component={HealthScreens} options={{ headerShown: false, tabBarLabel: 'Health' }} />
      <Tab.Screen name="Stats" component={StatsScreen} options={{ headerShown: false, tabBarLabel: 'Stats' }} />
    </Tab.Navigator>
  );
};

export default function App() {

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <FontProvider>
      <ChickenProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />  
          <Stack.Screen name="ChickenInfo" component={ChickenInfoScreen} options={{ headerShown: false }} />  
        </Stack.Navigator>
      </NavigationContainer>
      </ChickenProvider>
      </FontProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#1B1B1B", 
    position: "absolute",
    bottom: 20,
    height: 80,
    marginHorizontal: 10,
    borderRadius: 20,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
  tabBarLabel: {
    // color: "#FFFFFF",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
  },
});
