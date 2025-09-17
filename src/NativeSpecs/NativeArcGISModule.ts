import {TurboModule, TurboModuleRegistry} from 'react-native';

export interface Spec extends TurboModule {
  init(apiKey: string): Promise<string>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('ArcGISModule');
