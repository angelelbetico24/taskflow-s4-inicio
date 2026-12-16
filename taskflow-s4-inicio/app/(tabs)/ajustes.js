import { useState } from "react";
import { View, Text, Switch, Pressable, StyleSheet } from "react-native";
import { useTareas } from "../../components/TareasContext";
import Pantalla from "../../components/Pantalla";
import confirmar from "../../components/ui/confirmar";
import Segmentado from "../../components/ui/Segmentado";

export default function Ajustes() {
  const { borrarTodas } = useTareas();
  const [notificaciones, setNotificaciones] = useState(true);
  const [tamano, setTamano] = useState(1);

  function confirmarBorrarTodas() {
    confirmar("Borrar todas las tareas", "Esto no se puede deshacer", "Borrar", borrarTodas);
  }

  return (
    <Pantalla titulo="Ajustes">
      <View style={styles.pantalla}>
        <View style={styles.grupo}>
          <View style={styles.fila}>
            <Text style={styles.texto}>Notificaciones</Text>
            <Switch value={notificaciones} onValueChange={setNotificaciones} />
          </View>

          <View style={styles.bloqueSegmentado}>
            <Segmentado
              etiqueta="Tamaño de letra"
              opciones={[
                { valor: 0, texto: "Pequeña" },
                { valor: 1, texto: "Mediana" },
                { valor: 2, texto: "Grande" },
              ]}
              valor={tamano}
              alCambiar={setTamano}
            />
          </View>
        </View>

        <View style={styles.zonaPeligro}>
          <Text style={styles.tituloPeligro}>Zona de peligro</Text>
          <Pressable style={styles.peligro} onPress={confirmarBorrarTodas}>
            <Text style={styles.peligroTexto}>Borrar todas las tareas</Text>
          </Pressable>
        </View>
      </View>
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
    justifyContent: "space-between",
  },
  grupo: {
    backgroundColor: "#FAFAFA",
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  bloqueSegmentado: {
    paddingVertical: 16,
  },
  texto: {
    fontSize: 18,
    color: "#222222",
  },
  zonaPeligro: {
    borderTopWidth: 1,
    borderTopColor: "#FFCDD2",
    paddingTop: 16,
    marginBottom: 10,
  },
  tituloPeligro: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#B71C1C",
    textTransform: "uppercase",
    marginBottom: 10,
  },
  peligro: {
    backgroundColor: "#B71C1C",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  peligroTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
