import React, {useEffect} from 'react';
import {View, StyleSheet, Text} from 'react-native';
import ArcGIS from '../NativeSpecs/NativeArcGISModule';
import ArcGISMapView from '../NativeSpecs/NativeArcGISMapView';

const Map: React.FC = () => {
  useEffect(() => {
    ArcGIS.init(
      'API_KEY_HERE', // Replace with your actual API key,
    )
      .then(console.log)
      .catch(console.error);
  }, []);

  return (
    <View style={styles.container}>
      <Text>Map</Text>
      <ArcGISMapView style={styles.container} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
});

export default Map;
