import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import Home from '../screens/Home';
import Map from '../screens/MapScreen';
import Location from '../screens/Location';
// import City from "../screens/City";
// import Form from "../screens/Form";

export type RootStackParamList = {
  Home: undefined;
  Map: undefined;
  Location: undefined;
  City: undefined;
  Form: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppStack = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Map" component={Map} />
      <Stack.Screen name="Location" component={Location} />
      {/* <Stack.Screen name="Form" component={Form} /> */}
    </Stack.Navigator>
  );
};

export default AppStack;
