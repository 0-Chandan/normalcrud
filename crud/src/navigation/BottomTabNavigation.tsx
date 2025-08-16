import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialIcons";

import TaskList from "../screen/tasxlist/TaskList";
import AddTask from "../screen/tasxlist/AddTask";
import Profile from "../screen/profile/Profile";

const Tab = createBottomTabNavigator();

const BottomTabNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName="TaskList"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: "#2E7D32",
        tabBarInactiveTintColor: "#999",
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName = "";
          if (route.name === "TaskList") iconName = "list-alt";
          else if (route.name === "AddTask") iconName = "add-circle-outline";
          else if (route.name === "Profile") iconName = "person-outline";

          return (
            <View style={styles.iconContainer}>
              <Icon
                name={iconName}
                size={focused ? 28 : 24}
                color={color}
              />
              {focused && <View style={styles.activeDot} />}
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="TaskList" component={TaskList} options={{ title: "Tasks" }} />
      <Tab.Screen name="AddTask" component={AddTask} options={{ title: "Add Task" }} />
      <Tab.Screen name="Profile" component={Profile} options={{ title: "Profile" }} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: "absolute",
    height: 65,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    paddingBottom: Platform.OS === "ios" ? 15 : 8,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  activeDot: {
    width: 6,
    height: 6,
    backgroundColor: "#2E7D32",
    borderRadius: 3,
    position: "absolute",
    bottom: -8,
  },
});

export default BottomTabNavigation;
