import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

 type DiscoverScreenProps = {
  onGoToNews: () => void;
  onGoToFashionEconomy: () => void;
  onGoToLearnMore: () => void;
  onGoToYouMayLike: () => void;
};

export default function DiscoverScreen({
  onGoToNews,
  onGoToFashionEconomy,
  onGoToLearnMore,
  onGoToYouMayLike
}: DiscoverScreenProps) {

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>Descubre</Text>

      <Text style={styles.subtitle}>
        Artículos, actualidad y curiosidades sobre moda y estilo
      </Text>

      <View style={styles.divider} />

      <Pressable 
      style={styles.section}
      onPress={onGoToNews} 
      >
        <Text style={styles.sectionTitle}>Noticias</Text> {/* Sección de noticias */}
        <Ionicons
          name="arrow-forward"
          size={28}
          color="#234236"
        />
      </Pressable>

      <Pressable
      style={styles.section}
      onPress={onGoToFashionEconomy} 
      >
        <Text style={styles.sectionTitle}>Economía de la moda</Text> {/* Sección de economía de la moda */}
        <Ionicons
          name="arrow-forward"
          size={28}
          color="#234236"
        />
      </Pressable>

      <Pressable
        style={styles.section}
        onPress={onGoToLearnMore}
      >
        <Text style={styles.sectionTitle}>Saber más</Text>
         
        <Ionicons
          name="arrow-forward"
          size={28}
          color="#234236"
        />
      </Pressable>

      <Pressable
        style={styles.section}
        onPress={onGoToYouMayLike}
      >
        <Text style={styles.sectionTitle}>Puede Interesarte</Text>

        <Ionicons
          name="arrow-forward"
          size={28}
          color="#234236"
        />
      </Pressable>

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
    backgroundColor: '#F5F1E8',
    borderWidth: 2,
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
    color: '#234236',
    },
});
