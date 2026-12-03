import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewsScreen() {
    const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);

    return (
    <SafeAreaView style={styles.container}>
    <Text style={styles.screenTitle}>Noticias</Text>

      <ScrollView
        contentContainerStyle={styles.newsList}
        showsVerticalScrollIndicator={false}
        >
    
        {news.map((item) => (
    <Pressable
        key={item.id}
        onPress={() => setSelectedNewsId(item.id)}
        style={({ pressed }) => [
            styles.newsItem,
            pressed && styles.newsItemPressed,
    ]}
    >
        <Text style={styles.newsTitle}>
        {item.title}
        </Text>

        <Text style={styles.newsSubtitle}>
        {item.subtitle}
        </Text>

        <Text
        style={styles.newsExcerpt}
        numberOfLines={2}
        ellipsizeMode="tail"
        >
        {item.excerpt}
        </Text>

        <Text style={styles.newsDate}>
        {item.date}
        </Text>

        <View style={styles.newsDivider} />
    </Pressable>
    ))}
    </ScrollView>
    </SafeAreaView>
    );
    }

const news = [
  {
    id: '1',
    title: 'La moda española refuerza su presencia internacional',
    subtitle:
      'Las firmas nacionales continúan abriendo nuevos mercados fuera de España.',
    excerpt:
      'El sector busca crecer internacionalmente mientras mantiene la calidad, la identidad y la fabricación responsable como principales valores.',
    date: '21 de agosto de 2026',
  },

  {
  id: '2',
  title: 'Madrid prepara una nueva cita dedicada al diseño independiente',
  subtitle:
    'Diseñadores emergentes presentarán sus próximas colecciones en distintos espacios de la ciudad.',
  excerpt:
    'El encuentro pretende dar visibilidad a pequeños talleres, nuevas firmas y proyectos que apuestan por una producción más cercana y responsable.',
  date: '20 de agosto de 2026',
},

{
  id: '3',
  title: 'La artesanía recupera protagonismo entre las nuevas marcas',
  subtitle:
    'Cada vez más proyectos incorporan técnicas tradicionales en sus prendas y accesorios.',
  excerpt:
    'La elaboración manual y las producciones limitadas se convierten en una forma de diferenciarse frente a la fabricación masiva.',
  date: '19 de agosto de 2026',
},

{
  id: '4',
  title: 'Las firmas europeas vuelven a apostar por las tiendas físicas',
  subtitle:
    'La experiencia en el establecimiento gana importancia dentro de las estrategias de las marcas.',
  excerpt:
    'Los nuevos espacios combinan moda, arquitectura y atención personalizada para ofrecer una relación más cercana con el cliente.',
  date: '18 de agosto de 2026',
},

{
  id: '5',
  title: 'Los tejidos naturales ganan terreno en las colecciones masculinas',
  subtitle:
    'El lino, la lana y el algodón aumentan su presencia en las propuestas de las próximas temporadas.',
  excerpt:
    'Las marcas buscan prendas duraderas y versátiles mediante materiales naturales que aportan comodidad y una apariencia más cuidada.',
  date: '17 de agosto de 2026',
},
];

const styles = StyleSheet.create({
    
container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    alignItems: 'center',
    paddingTop: 20,
},

  screenTitle: {
  width: '100%',
  color: '#234236',
  fontSize: 28,
  fontWeight: '700',
  textAlign: 'center',
  paddingHorizontal: 20,
  marginTop: 10,
  marginBottom: 6,
},

newsTitle: {
    color: '#234236',
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28
},
  newsSubtitle: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
    marginTop: 8,
},

newsExcerpt: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    marginTop: 8,
},

newsDate: {
    color: '#555555',
    fontSize: 12,
    marginTop: 10,
},

newsItem: {
  width: '100%',
  paddingHorizontal: 20,
},

newsDivider: {
  width: '100%',
  height: 1,
  backgroundColor: '#A67C52',
  marginTop: 18,
  marginBottom: 18,
},

newsList: {
  paddingTop: 20,
  paddingBottom: 30,
},

newsItemPressed: {
  opacity: 0.6,
},

});