import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';
import CustomScreenContainer from "@/components/CustomScreenContainer"
export default function LoginScreen() {
  const router = useRouter();

  return (
    <CustomScreenContainer>
      <Text>Login</Text>
      <Button title="Entrar" onPress={() => router.replace('/(tabs)/streak')} />  
    </CustomScreenContainer> //                           ^ funcion flecha (arrow function) que igual a escribir digamos function entrar() {etc}
  );
}