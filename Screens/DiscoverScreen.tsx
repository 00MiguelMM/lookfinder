import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function DiscoverScreen() {

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>Descubre</Text>

      <Text style={styles.subtitle}>
        Artículos, actualidad y curiosidades sobre moda y estilo
      </Text>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Noticias</Text> {/* Sección de noticias */}
        <Ionicons
          name="arrow-forward"
          size={28}
          color="#A67C52"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Economía de la moda</Text> {/* Sección de economía de la moda */}

        <Ionicons
          name="arrow-forward"
          size={28}
          color="#A67C52"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saber más</Text> {/* Sección de saber más */}

        <Ionicons
          name="arrow-forward"
          size={28}
          color="#A67C52"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Puede Interesarte</Text> {/* Sección de puede interesarte */}

        <Ionicons
          name="arrow-forward"
          size={28}
          color="#A67C52"
        />
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

    container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 20,
    },

    title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#234236',
    },

    divider: {
    width: 50,
    height: 2,
    backgroundColor: '#A67C52',
    marginTop: 16,
    },

    subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#234236',
    marginTop: 10,
    paddingHorizontal: 24,
    },

    section: {
    marginTop: 24,
    height: 70,
    backgroundColor: '#234236',
    borderTopWidth: 5,
    borderBottomWidth: 5,
    borderLeftWidth: 3,
    borderRightWidth: 3,
    borderColor: '#A67C52',
    borderRadius: 12,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    },

    sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#A67C52',
    },
});
