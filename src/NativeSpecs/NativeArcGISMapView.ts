import {requireNativeComponent, ViewProps} from 'react-native';
import {ComponentType} from 'react';

interface NativeArcGISMapViewProps extends ViewProps {
  // Add other props here if needed
  style: any;
}

const ArcGISMapView: ComponentType<NativeArcGISMapViewProps> =
  requireNativeComponent<NativeArcGISMapViewProps>('ArcGISMapView');

export default ArcGISMapView;
