
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Dashboard } from './view/dashboard';
import { Home } from './view/home';
import { DetailCrypto } from './view/detailcrypto';
import 'react-native-gesture-handler';
import { Favoris } from './view/favoris';



export default function App() {
  const Stack = createNativeStackNavigator();
  const navtheme = {
    ...DefaultTheme,
    colors : {
      ...DefaultTheme.colors,

      background : "transparent"
    }
  }
 
  return (
    <NavigationContainer theme={navtheme}>
      <Stack.Navigator initialRouteName='dashboard' screenOptions={{headerShown:false,animation:"fade"}}>
        <Stack.Screen name='dashboard' component={Dashboard}/>
        <Stack.Screen name='home' component={Home}/>
        <Stack.Screen name='detailcrypto' component={DetailCrypto}/>
        <Stack.Screen name='favoris' component={Favoris}/>
      </Stack.Navigator>
    </NavigationContainer>
    
  );
}
