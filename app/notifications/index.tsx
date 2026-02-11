import { MaterialIcons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const notifications = [
  {
    id: '1',
    title: 'Paquete en tránsito',
    description: 'Tu paquete está en camino y llegará pronto a tu domicilio.'
  },
  {
    id: '2',
    title: 'Dirección incompleta',
    description: 'Por favor, actualiza la dirección de entrega para evitar retrasos.'
  },
  {
    id: '3',
    title: 'Entrega fallida',
    description: 'No fue posible entregar tu paquete. Revisa los detalles y reprograma.'
  },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      {/* AppBar */}
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>Notificaciones</Text>
        <View style={{ width: 28 }} />
      </View>
      {/* Lista de notificaciones */}
      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 32 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <MaterialIcons name="warning" size={28} color="#FFA000" style={{ marginRight: 12 }} />
              <View>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.description}</Text>
              </View>
            </View>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 48,
    paddingHorizontal: 20,
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  appBarTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
  },
  card: {
    backgroundColor: '#FFF8E1',
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFA000',
    marginBottom: 2,
  },
  cardDesc: {
    fontSize: 14,
    color: '#333',
    marginRight: 12,
  },
});
