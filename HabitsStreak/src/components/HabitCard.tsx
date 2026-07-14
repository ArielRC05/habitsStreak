import { Pressable, Text, View, StyleSheet, Button } from "react-native";

import { Colors } from "@/theme/colors";

import { useRouter } from "expo-router";

type HabitCardType = {
    name: string;
    streak: number;
}

export default function HabitCard( {name, streak}: HabitCardType ) { 
    const test = () =>{
        console.log(name);
    }
    return(
        <Pressable style={styles.card} onPress={test}>
            <Pressable style={styles.numberCard}>
                <Text style={styles.numberFont}>{streak}</Text>
            </Pressable>
            <Text style={styles.fontCard}>{name}</Text>
        </Pressable>
    )
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.barelyNotBackground,
        alignItems: "baseline",
        justifyContent: "flex-start",
        flexDirection: "row", //direction of elements
        gap: 10, //separate elements
        marginVertical: 12,
        padding: 14, // "space" around the object 
        //border
        borderRadius: 5, //round efect
        borderWidth: 1,
        borderColor: Colors.inactiveTab,

        
    },
    fontCard: {
        color: Colors.lightBlue,
        fontSize: 18,
        fontWeight: "bold",
    },
    numberCard: {
        backgroundColor: Colors.inactiveTab,
        borderRadius: 5,
        padding: 8,
    },
    numberFont: {
        fontSize: 22,
        fontWeight: "bold",
    },
});