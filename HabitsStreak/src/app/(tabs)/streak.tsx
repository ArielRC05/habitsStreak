import { Text, View, StyleSheet, Button } from "react-native";
import { useRouter } from "expo-router";
import CustomScreenContainer from "@/components/CustomScreenContainer";

export default function Streak() {
  const router = useRouter();

    return (
        <CustomScreenContainer>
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
        </CustomScreenContainer>
        
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 5,
    alignItems: "center",
    justifyContent: "center",
  },
});
