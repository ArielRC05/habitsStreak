import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { habits } from "../../data/habits";

export default function Habit() {

    const { id } = useLocalSearchParams();

    const habitId = Number(id);

    const habit = habits.find(h => h.id === habitId);

    if (!habit) {
        return <Text>Hábito no encontrado</Text>;
    }

    return (
        <View>
            <Text>{habit.title}</Text>
            <Text>{habit.streak}</Text>
        </View>
    );
}