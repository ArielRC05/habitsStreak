import { ReactNode } from "react";
import { Colors } from "@/theme/colors";
import { View } from "react-native";
import { ScreenContainerProps } from "react-native-screens";

export default function CustomScreenContainer( {children}: ScreenContainerProps ) { //for reusing a screenContainer around the app
    return(
        <View
            style={{
                flex: 1,
                backgroundColor: Colors.backgroundBlack,
                padding: 20,
            }}
        >
            {children} 
        </View>
    );
}