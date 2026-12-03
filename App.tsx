import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from  'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react'; {/* Permite guardar y cambiar la pantalla que se muestra */}
import DiscoverScreen from './Screens/DiscoverScreen'; {/* Importa la pantalla Descubre para poder mostrarla desde App.tsx */}
import SearchScreen from './Screens/SearchScreen';
import ProfileScreen from './Screens/ProfileScreen';
import NewsScreen from './Screens/NewsScreen';
import FashionEconomyScreen from './Screens/FashionEconomyScreen';
import LearnMoreScreen from './Screens/LearnMoreScreen';
import YouMayLikeScreen from './Screens/YouMayLikeScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {currentScreen === 'home' && (
        <>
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
  </>
)}

    {currentScreen === 'search' && (
      <SearchScreen />
    )}

    {currentScreen === 'discover' && (
      <DiscoverScreen 
      onGoToNews={() => setCurrentScreen('news')}
      onGoToFashionEconomy={() => setCurrentScreen('fashion-economy')}
      onGoToLearnMore={() => setCurrentScreen('learn-more')}
      onGoToYouMayLike={() => setCurrentScreen('you-may-like')}
      />
    )}

          {currentScreen === 'news' && (
            <NewsScreen />
          )}

          {currentScreen === 'fashion-economy' && (
            <FashionEconomyScreen />
          )}

          {currentScreen === 'learn-more' && (
            <LearnMoreScreen />
          )}

          {currentScreen === 'you-may-like' && (
            <YouMayLikeScreen />
          )}

    {currentScreen === 'profile' && (
      <ProfileScreen />
    )}

<View style={styles.bottomBar}> {/* Barra inferior de navegación */}

  {/* Botón Inicio */}
  <Pressable
    style={styles.navItem}
    onPress={() => setCurrentScreen('home')}>
    
    <Ionicons
      name="home"
      size={24}
      color={currentScreen === 'home' ? '#A67C52' : '#F5F1E8'}
      />
    <Text 
      style={
        currentScreen === 'home' 
          ? styles.activeNavText
          : styles.navText     
        }>
      Inicio
    </Text>
  </Pressable>

  {/* Botón Buscar */}
  <Pressable
    style={styles.navItem}
    onPress={() => setCurrentScreen('search')}>

    <Ionicons
      name="search"
      size={24}
      color={currentScreen === 'search' ? '#A67C52' : '#F5F1E8'}
      />

    <Text
      style={
        currentScreen === 'search'
          ? styles.activeNavText
          : styles.navText
        }>
          Buscar
    </Text>
  </Pressable>

  {/* Botón Descubre */}
  <Pressable
    style={styles.navItem}
    onPress={() => setCurrentScreen('discover')}>

    <Ionicons
      name="compass-outline"
      size={24}
      color={currentScreen === 'discover' ? '#A67C52' : '#F5F1E8'}
      />

    <Text
      style={
        currentScreen === 'discover'
          ? styles.activeNavText
          : styles.navText
        }>
          Descubre
    </Text>
  </Pressable>

  {/* Botón Perfil */}
  <Pressable
    style={styles.navItem}
    onPress={() => setCurrentScreen('profile')}>

    <Ionicons
      name="person-outline"
      size={24}
      color={currentScreen === 'profile' ? '#A67C52' : '#F5F1E8'}
      />

    <Text
      style={
        currentScreen === 'profile'
          ? styles.activeNavText
          : styles.navText
        }>
          Perfil
    </Text>
  </Pressable>
</View>
    </SafeAreaView>
    </SafeAreaProvider>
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

