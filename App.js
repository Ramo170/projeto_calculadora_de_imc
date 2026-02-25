import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Image } from 'react-native';

export default function App() {

  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');

  const calcularIMC = () => {
    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);
    if (isNaN(pesoNum) || isNaN(alturaNum) || alturaNum <= 0) {
      alert('Por favor, insira valores válidos para peso e altura.');
      return;
    }
    const imc = pesoNum / (alturaNum * alturaNum);
    
    if (imc < 18.5){
      alert('Abaixo do peso');
    } else if (imc >= 18.5 && imc < 25){
      alert('Peso normal');
    } else if (imc >= 25 && imc < 30){
      alert('Sobrepeso');
    } else{
      alert('Obesidade');
    }

    alert(imc.toFixed(2));

    setPeso('');
    setAltura('');
    }

  return (
    <View style={styles.container}>
      <Image source={require('./assets/images.jpg')} style={{width: 100, height: 100}} />
      <Text>IMC - Indice de Massa Corporal</Text>
      <View>
        <TextInput placeholder='Digite seu peso' keyboardType='numeric' style={styles.input}
        value={peso}
        onChangeText={setPeso}/>
        <TextInput placeholder='Digite a sua altura' keyboardType='numeric' style={styles.input}
        value={altura}
        onChangeText={setAltura}/>
        <TouchableOpacity style={styles.button} onPress={calcularIMC}>
           <Text style={styles.buttonText}>Calcular</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    margin: 10,
    borderRadius: 5,
    width: 200,
    padding: 10,
  },
  button: {
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 5,
    width: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  }
});
