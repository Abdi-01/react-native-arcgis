import React, {useState} from 'react';
import {View, Text, Button, Platform} from 'react-native';
import {request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';

const Location: React.FC = () => {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const askPermission = async () => {
    const result = await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    );

    if (result === RESULTS.GRANTED) {
      console.log('✅ Permission granted');
      getCurrentLocation();
    } else {
      console.log('❌ Permission denied');
      setError('Permission denied');
    }
  };

  const getCurrentLocation = () => {
    setError(null);
    Geolocation.getCurrentPosition(
      position => {
        console.log('Position:', position);

        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      err => {
        setError(err.message);
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  return (
    <View>
      <Text>Location Permission Example</Text>
      <Button title="Request Location" onPress={askPermission} />
      {location && (
        <View>
          <Text>Latitude: {location.latitude}</Text>
          <Text>Longitude: {location.longitude}</Text>
        </View>
      )}
      {error && <Text style={{color: 'red'}}>{error}</Text>}
    </View>
  );
};

export default Location;
