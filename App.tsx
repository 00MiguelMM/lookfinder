import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from  'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react'; // Permite guardar y cambiar la pantalla que se muestra
import DiscoverScreen from './Screens/DiscoverScreen'; // Importa la pantalla Descubre para poder mostrarla desde App.tsx

import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  if (currentScreen === 'discover') {
  return (
    <DiscoverScreen
      onGoHome={() => setCurrentScreen('home')}
    />
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.settingsButton}>
        <Ionicons
          name="settings-outline"
          size={24}
          color="#A67C52"
        />
      </View>

      <Text style={styles.title}>LookFinder</Text>

        <Text style={styles.subtitle}>
          "La moda se desvanece, el estilo es eterno" Yves Saint Laurent
        </Text>

      <View style={styles.divider} />

      <View style={styles.bottomBar}>
      <View style={styles.navItem}>
    <Ionicons name="home" size={24} color="#A67C52" />
    <Text style={styles.activeNavText}>Inicio</Text>
  </View>

  <View style={styles.navItem}>
    <Ionicons name="search-outline" size={24} color="#F5F1E8" />
    <Text style={styles.navText}>Buscar</Text>
  </View>

  <Pressable
  style={styles.navItem}
  onPress={() => setCurrentScreen('discover')}
>
  <Ionicons name="compass-outline" size={24} color="#F5F1E8" />
  <Text style={styles.navText}>Descubre</Text>
</Pressable>

  <View style={styles.navItem}>
    <Ionicons name="person-outline" size={24} color="#F5F1E8" />
    <Text style={styles.navText}>Perfil</Text>
  </View>
</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    textAlign: 'center',
    color: '#234236',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#234236',
    marginTop: 10,
  },

  divider: {
  width: 50,
  height: 2,
  backgroundColor: '#A67C52',
  alignSelf: 'center',
  marginTop: 16,
},

settingsButton: {
  position: 'absolute',
  top: 35,
  right: 24,
  width: 42,
  height: 42,
  borderRadius: 21,
  backgroundColor: '#234236',
  borderWidth: 2,
  borderColor: '#A67C52',
  alignItems: 'center',
  justifyContent: 'center',
},

bottomBar: {
  position: 'absolute',
  bottom: 45,
  left: 0,
  right: 0,
  height: 70,
  paddingTop: 6,
  paddingBottom: 6,
  backgroundColor: '#234236',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-around',
  borderTopWidth: 2,
  borderTopColor: '#A67C52',
  borderBottomWidth: 2,
  borderBottomColor: '#A67C52',
},

navItem: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
},

navText: {
  fontSize: 12,
  color: '#F5F1E8',
},

activeNavText: {
  fontSize: 12,
  fontWeight: '600',
  color: '#A67C52',
},
});

