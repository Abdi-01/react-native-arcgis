// src/screens/LocationScreen.js
import React, {useEffect} from 'react';
import {View, Text, Button, Platform} from 'react-native';
import {request, PERMISSIONS, RESULTS} from 'react-native-permissions';

const Location: React.FC = () => {
  const askPermission = async () => {
    const result = await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    );

    if (result === RESULTS.GRANTED) {
      console.log('✅ Permission granted');
    } else {
      console.log('❌ Permission denied');
    }
  };

  //   useEffect(() => {
  //     askPermission();
  //   }, []);

  return (
    <View>
      <Text>Location Permission Example</Text>
      <Button title="Request Again" onPress={askPermission} />
    </View>
  );
};

export default Location;
