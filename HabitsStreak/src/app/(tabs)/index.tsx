import { Pressable, Text, View, StyleSheet, Button } from "react-native";
import { router, useRouter } from "expo-router";



export default function Index() {
  const router = useRouter();
    return (
          <View style={styles.container}>
            <View style={styles.rowCB}>
              <Pressable
                  onPress={() => console.log("Perfil")}
                  style={[styles.circleButton, styles.red]}
              >
                  <Text>Perfil</Text>
              </Pressable>
              <Pressable
                  onPress={() => console.log("Add")}
                  style={[styles.circleButton, styles.blue]}
              >
                  <Text>Add</Text>
              </Pressable>
              <Pressable
                  onPress={() => console.log("Fuego jej")}
                  style={[styles.circleButton, styles.green]}
              >
                  <Text>Streak</Text>
              </Pressable>
          </View>
        </View>
         
        
    );

}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "orange"
  },
  circleButton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  red : {
    backgroundColor: "red",
  },
  blue: {
    backgroundColor: "blue",
  },
  green: {
    backgroundColor: "green",
  },
  rowCB: { //colocar en fila los botones circulares
    flex: 0,
    flexDirection: "row",
    width: "100%", //para que utilice todo el ancho de la pantalla
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "yellow"
  }
});

