import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, TouchableOpacity, View, SafeAreaView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Image source={require('./src/image/casual_dog.png')} style = {styles.resize}/>
      
      <View style = {styles.espacamento}/>

      <Text style={styles.letra1}>Ótimo dia!</Text>
      <Text>Como deseja acessar?</Text>

      <View style = {styles.espacamento}/>

      <TouchableOpacity style= {styles.btn1}>
        <Image source = {require('./src/image/Google.png')} style = {styles.btnimage}/>
        <View style = {styles.btnseparador}/>
      <Text style = {styles.btntexto2}>Como deseja acessar?</Text>
      </TouchableOpacity>


      <TouchableOpacity style= {styles.btn2}>
      <Text style = {styles.btntexto}>           Outras opções          </Text>
      </TouchableOpacity>


      <StatusBar style="auto" />
    </SafeAreaView>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resize: {
   width: 350,
   height: 300,
   resizeMode: 'stretch'

  },
  letra1: {
    fontSize: 36,
   justifyContent: 'center',
   color: '#3d3d3dff',
   fontWeight: 'bold'
  },
  letra2: {
    fontSize: 16,
    justifyContent: 'center',
    color: 'black',
    fontWeight: 'bold'
  },
  btn1: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#56c67a',
    borderWidth: 0.5,
    borderColor: 'green',
    height: 45,
    borderRadius: 5,
    margin: 5,
    padding: 15,
    width: 290
  },
  btn2: {
    width: 290,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    fontWeight: 'bold',
    borderWidth: 0.5,
    borderColor: 'green',
    height: 45,
    borderRadius: 5,
    margin: 5,
    padding: 15
  },
  btnimage: {
    paddin: 10,
    margin: 5,
    height: 30,
    width: 30,
    backgroundColor: 'white',
    resizeMode: 'stretch'
  },
  btnseparador: {
   backgroundColor: '#41cd72ff',
   width: 1,
   height: 40
  },
  btntexto: {
    marginBottom: 0,
    marginTop: -6,
    marginLeft: 30,
    fontWeight: 'bold',
    color: '#504848ff'
    
  },
    btntexto2: {
    marginBottom: 0,
    marginLeft: 28,
    marginTop: -6,
    //fontWeight: 'bold',
    color: 'white'
    
  }
  ,
  espacamento: {
    marginBottom: 10,
    padding: 10
  }
});
