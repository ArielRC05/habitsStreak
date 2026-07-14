import { Text, View, StyleSheet, Button } from "react-native";
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router";
import { habits } from "../../data/habits";
import CustomScreenContainer from "@/components/CustomScreenContainer"
import HabitCard from "@/components/HabitCard";

export default function Streak() {
    const router = useRouter();
    return (
        <CustomScreenContainer>
            {habits.map(habit => (
                <HabitCard //loads every habit in a card 
                    name={habit.title}
                    streak={habit.streak}
                />
            ))}
        </CustomScreenContainer>
        
    );
}
