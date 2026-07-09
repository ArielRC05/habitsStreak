import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs
          screenOptions={
            {
              headerShown: true,
              tabBarStyle: {
                backgroundColor: "transparent",
                position: "absolute",
                borderTopWidth: 0,
                elevation: 0,
                shadowOpacity: 0,
              }
            }
          }

        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: "Perfil",
                }}
            />

            <Tabs.Screen
                name="streak"
                options={{
                    title: "Streak",
                }}
            />
        </Tabs>
    );
}