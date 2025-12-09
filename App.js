import { useFonts } from 'expo-font';
import { Text, View } from 'react-native';
import ProfileScreen from './screens/ProfileScreen';

export default function App() {
  console.log("🟡 App çalıştı!");

  const [fontsLoaded] = useFonts({
    Montserrat: require('./assets/fonts/Montserrat-Regular.ttf'),
    MontserratBold: require('./assets/fonts/Montserrat-Bold.ttf'),
  });

  console.log("🔵 fontsLoaded:", fontsLoaded);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Fontlar yükleniyor...</Text>
      </View>
    );
  }

  return <ProfileScreen />;
}
