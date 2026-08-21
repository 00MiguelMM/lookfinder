import {StyleSheet, Text} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FashionEconomyScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Economía de la moda</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    alignItems: 'center',
    paddingTop: 20,
  },
});
