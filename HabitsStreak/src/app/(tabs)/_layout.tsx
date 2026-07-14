import { Tabs } from "expo-router";
import { Colors } from "@/theme/colors";

//Icons
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'; 
import Entypo from '@expo/vector-icons/Entypo';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
    return (
        <Tabs
          screenOptions={
            {
              headerShown: false,
              tabBarActiveTintColor: Colors.activeTab,
              tabBarInactiveTintColor: Colors.inactiveTab,
              tabBarShowLabel: false,
              tabBarStyle: {
                backgroundColor: "transparent",
                position: "absolute",
                borderTopWidth: 0, //erases top border
                elevation: 0, //Android: erases shadow
                shadowOpacity: 0, //Iphone: erases shadow (i put it but i dont actually have an iphone lol)
              }
            }
          }

        >
            <Tabs.Screen
                name="index" //busca el archivo con ese nombre tsx
                options={{
                    title: "Home",
                    tabBarIcon: ({color, size}) => (
                        <MaterialCommunityIcons
                            name="home"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="create"
                options={{
                    title: "Create",
                    tabBarIcon: ({color, size}) => (
                        <Entypo
                            name="circle-with-plus"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({color, size}) => (
                        <Ionicons
                            name="person"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="streak"
                options={{
                    title: "Streak",
                    tabBarIcon: ({color, size}) => (
                        <MaterialCommunityIcons
                            name="fire-circle"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}