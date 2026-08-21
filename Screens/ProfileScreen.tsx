import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <Text style={styles.subtitle}>
        Tus prendas y contenidos favoritos{'\n'}siempre a mano
      </Text>

      <View style={styles.divider} />

      <View style={styles.profileImage}>
      <Text style={styles.profileInitial}>M</Text>
      </View>

      <Text style={styles.name}>Miguel Martínez</Text>
      <Text style={styles.username}>@miguel</Text>

      <View style={styles.savedSection}>
      <Text style={styles.savedSectionText}>Prendas guardadas</Text>
      <Ionicons name="arrow-forward" size={28} color="#355E4A" />
      </View>

      <View style={styles.savedSection}>
      <Text style={styles.savedSectionText}>Contenido guardado</Text>
      <Ionicons name="arrow-forward" size={28} color="#355E4A" />
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F5F1E8',
    paddingTop: 30,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#355E4A',
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#234236',
    marginTop: 10,
    paddingHorizontal: 24,
    },

    divider: {
    width: 50,
    height: 2,
    backgroundColor: '#A67C52',
    marginTop: 16,
    marginBottom: 25,
    },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#A67C52',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },

  profileInitial: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#F5F1E8',
  },

  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#355E4A',
    marginBottom: 14,
  },

  username: {
    fontSize: 15,
    color:'#A67C52',
  },

  savedSection: {
    height: 70,
    borderWidth: 2,
    borderColor: '#A67C52',
    borderRadius: 12,
    paddingHorizontal: 24,
    alignSelf: 'stretch',
    marginTop: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  savedSectionText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#355E4A',
  },
});
