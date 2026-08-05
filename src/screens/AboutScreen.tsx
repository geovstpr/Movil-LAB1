import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acerca de</Text>
      <Text>App creada para el curso de Programación para Dispositivos Móviles.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold' },
});