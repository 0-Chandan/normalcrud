import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
const Stack = createStackNavigator();

import TaskList from "../screen/tasxlist/TaskList";
import Signup from "../screen/auth/Signup";
import Login from "../screen/auth/Login";
import AddTask from "../screen/tasxlist/AddTask";
import BottomTabNavigation from "./BottomTabNavigation";

const StackNavigation = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
         initialRouteName="Login">
            <Stack.Screen
                name="Signup"
                component={Signup}  
            />
            <Stack.Screen
                name="Login"
                component={Login}
            />  
            <Stack.Screen   
                name="TaskList"
                component={TaskList}
                     
            />
           <Stack.Screen   
                name="BottomTabNavigation"
                component={BottomTabNavigation}
                     
            />
                 
        </Stack.Navigator>
    );
}
export default StackNavigation;