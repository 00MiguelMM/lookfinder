import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

type DiscoverScreenProps = {
  onGoHome: () => void;
};

export default function DiscoverScreen({
  onGoHome,
}: DiscoverScreenProps) {
  return (

<SafeAreaView>
  <Text>Descubre</Text>

  <View>
    <TouchableOpacity onPress={onGoHome}>
      <Ionicons name="home-outline" size={24} color="#6B6B6B" />
      <Text>Inicio</Text>
    </TouchableOpacity>
  </View>
</SafeAreaView>
  );
}