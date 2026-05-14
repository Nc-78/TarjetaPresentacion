import {StyleSheet, View} from 'react-native';
import Presentacion from './components/Presentacion';
import{SafeAreaProvider} from 'react-native-safe-area-context';

export default function App(){
  return(
    <SafeAreaProvider>
      <View>
        <Presentacion/>
      </View>
    </SafeAreaProvider>
  )
}