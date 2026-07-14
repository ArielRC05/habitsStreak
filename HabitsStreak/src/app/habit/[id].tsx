import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { habits } from "../../data/habits";
import CustomScreenContainer from "@/components/CustomScreenContainer"
export default function Habit() {
    const { id } = useLocalSearchParams();
    const habitId = Number(id);
    const habit = habits.find(h => h.id === habitId);

    if (!habit) {
        return <Text>{"Probando"}</Text>;
    }
    return ( //returns a habit depending of the ID
        <View>
            <Text>{habit.title}</Text>
            <Text>{habit.streak}</Text>
        </View>
    );
}