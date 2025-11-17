// AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import AddPetScreen from './screens/AddPetScreen';
import PetDetailsScreen from './screens/PetDetailsScreen';
import EditPetScreen from './screens/EditPetScreen';
import EditHomeScreen from './screens/EditHomeScreen';
import PetListScreen from './screens/PetListScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
     return (
          <Tab.Navigator
               initialRouteName="HomeList"
               screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: '#fff',
                    tabBarInactiveTintColor: '#ffffff73',
                    tabBarStyle: { backgroundColor: '#3aa05a', height: 60, paddingBottom: 8 },
               }}
          >
               <Tab.Screen
                    name="HomeList"
                    component={HomeScreen}
                    options={{
                         title: 'Início',
                         tabBarIcon: ({ color }) => (
                              <Ionicons name="home-outline" size={22} color={color} />
                         ),
                    }}
               />
               <Tab.Screen
                    name="PetList"
                    component={PetListScreen}
                    options={{
                         title: 'Pets',
                         tabBarIcon: ({ color }) => (
                              <Ionicons name="paw-outline" size={22} color={color} />
                         ),
                    }}
               />
               <Tab.Screen
                    name="Add"
                    component={AddPetScreen}
                    options={{
                         title: 'Cadastrar',
                         tabBarIcon: ({ color }) => (
                              <Ionicons name="add-circle-outline" size={26} color={color} />
                         ),
                    }}
               />
               <Tab.Screen
                    name="EditHome"
                    component={EditHomeScreen}
                    options={{
                         title: 'Lembretes',
                         tabBarIcon: ({ color }) => (
                              <Ionicons name="alarm-outline" size={22} color={color} />
                         ),
                    }}
               />
          </Tab.Navigator>
     );
}

export default function AppNavigator() {
     return (
          <NavigationContainer>
               <Stack.Navigator
                    initialRouteName="Login"
                    screenOptions={{
                         headerStyle: { backgroundColor: '#fff' },
                         headerTintColor: '#133d20',
                         headerTitleStyle: { fontWeight: '700' },
                    }}
               >
                    <Stack.Screen
                         name="Login"
                         component={LoginScreen}
                         options={{ headerShown: false }}
                    />
                    <Stack.Screen
                         name="Main"
                         component={MainTabs}
                         options={{ headerShown: false }}
                    />
                    <Stack.Screen
                         name="PetDetails"
                         component={PetDetailsScreen}
                         options={({ route }) => ({
                              title: route.params?.petName ?? 'Detalhes do Pet',
                         })}
                    />
                    <Stack.Screen
                         name="EditPet"
                         component={EditPetScreen}
                         options={{ title: 'Editar Pet' }}
                    />
               </Stack.Navigator>
          </NavigationContainer>
     );
}
