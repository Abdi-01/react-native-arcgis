import {NavigationContainer} from '@react-navigation/native';
import AppStack from './src/navigation/AppStack';

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <AppStack />
    </NavigationContainer>
  );
};

export default App;
