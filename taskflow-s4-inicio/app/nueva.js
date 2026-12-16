import { useState } from 'react';
import { View, Text, TextInput, Switch, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTareas } from '../components/TareasContext';
import Pantalla from '../components/Pantalla';
import Boton from '../components/ui/Boton';
import SelectorFecha from '../components/ui/SelectorFecha';

const hoy = () => new Date().toISOString().split('T')[0];

export default function Nueva() {
  const router = useRouter();
  const { añadir } = useTareas();

  const [titulo, setTitulo] = useState('');
  const [fecha, setFecha] = useState(hoy());
  const [urgente, setUrgente] = useState(false);
  const [error, setError] = useState(false);

  function guardar() {
    const fechaValida = fecha.trim().length >= 8;

    if (titulo.trim() === '' || !fechaValida) {
      setError(true);
      return;
    }

    setError(false);
    añadir(titulo.trim(), fecha, urgente);
    router.back();
  }

  return (
    <Pantalla titulo="Nueva tarea">
      <View style={styles.pantalla}>
        <TextInput
          style={styles.campo}
          placeholder="Título"
          placeholderTextColor="#CCCCCC"
          value={titulo}
          onChangeText={setTitulo}
        />

        <SelectorFecha valor={fecha} alCambiar={setFecha} />

        <View style={styles.filaSwitch}>
          <Text style={styles.texto}>Urgente</Text>
          <Switch value={urgente} onValueChange={setUrgente} />
        </View>

        {error && (
          <Text style={styles.error}>Error 400: formato inválido</Text>
        )}

        <View style={styles.botones}>
          <Boton titulo="Guardar" onPress={guardar} />
          <Boton
            titulo="Cancelar"
            variante="secundario"
            onPress={() => router.back()}
          />
        </View>
      </View>
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  campo: {
    borderBottomWidth: 1,
    borderBottomColor: '#DDDDDD',
    fontSize: 18,
    paddingVertical: 10,
    marginBottom: 20,
    color: '#222222',
  },
  filaSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  texto: {
    fontSize: 18,
    color: '#222222',
  },
  error: {
    fontSize: 12,
    color: '#E57373',
    marginBottom: 16,
  },
  botones: {
    flexDirection: 'row',
    gap: 12,
  },
});
