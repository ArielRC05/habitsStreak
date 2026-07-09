import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <View>
      <Text>Login</Text>
      <Button title="Entrar" onPress={() => router.replace('/')} />  
    </View> //                           ^ funcion flecha (arrow function) que igual a escribir digamos function entrar() {etc}
  );
}