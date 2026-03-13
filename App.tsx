import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/screens/LoginScreen';
import ProfileSetupScreen from './src/screens/ProfileSetupScreen';
import HomeScreen from './src/screens/HomeScreen';
import AddSeedScreen from './src/screens/AddSeedScreen';
import SeedDetailScreen from './src/screens/SeedDetailScreen';
import ExchangeRequestScreen from './src/screens/ExchangeRequestScreen';
import MessagesScreen from './src/screens/MessagesScreen';
import MySeedsScreen from './src/screens/MySeedsScreen';

export type RootStackParamList = {
  Login: undefined;
  ProfileSetup: undefined;
  Home: undefined;
  AddSeed: undefined;
  SeedDetail: undefined;
  ExchangeRequest: undefined;
  Messages: undefined;
  MySeeds: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddSeed" component={AddSeedScreen} />
        <Stack.Screen name="SeedDetail" component={SeedDetailScreen} />
        <Stack.Screen name="ExchangeRequest" component={ExchangeRequestScreen} />
        <Stack.Screen name="Messages" component={MessagesScreen} />
        <Stack.Screen name="MySeeds" component={MySeedsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
