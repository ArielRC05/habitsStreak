import { Text, View, StyleSheet, Button } from "react-native";
import { useRouter } from "expo-router";

export default function streak() {
  const router = useRouter();

    return (
        <View>
            <Button
                title="Login"
                onPress={() => router.push("/login")} //cuando se presione tal, 
            />
            <Button
                title="Create"
                onPress={() => console.log("Create ")}
            />
            <Button
                title="Streak"
                onPress={() => console.log("/streak")}
            />
            <Button
                title="Habit 2"
                onPress={() => router.push("/habit/2")} 
            />
        </View>
        
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 5,
    alignItems: "center",
    justifyContent: "center",
  },
});
