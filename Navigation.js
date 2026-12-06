import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Login from "./Login.js";
import Home from "./Home.js";
import Add from "./Add.js";
import Edit from "./Edit.js";

const Stack = createNativeStackNavigator();

const Navigation = () => {
    return(
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: true}}>
                <Stack.Screen name='Login' component={Login} options={{title: 'Welcome Back'}} />
                <Stack.Screen name='Home' component={Home} options={{title: 'Expense Manager'}} />
                <Stack.Screen name='Add' component={Add} options={{title: 'Add Income/Expense'}} />
                <Stack.Screen name='Edit' component={Edit} options={{title: 'Edit Income/Expense'}} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
export default Navigation;