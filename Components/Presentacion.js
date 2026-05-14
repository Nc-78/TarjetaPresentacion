import {StyleSheet, Text, Image, View, Linking, ScrollView, Pressable} from 'react-native';
import{SafeAreaView} from 'react-native-safe-area-context';
export default function Presentacion() {
  const Instagram = () => {
    Linking.openURL('https://www.instagram.com/_nc_017?igsh=eHhlZmNkOXl6Y2E=')
  }
    return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <View style={styles.container}>
            <Text style={styles.titulo}> Carta de Presentacion </Text>
            <Text style={styles.nombre}> Nombre: Nahiara Abigail. </Text>
            <Text style={styles.apellido}> Apellido: Cabrera. </Text>
            <Text style={styles.fecha}> Fecha de Nacimiento: 03/02/2009 </Text>
            <Text style={styles.edad}> Edad: 17 </Text>
          </View>
        </View>
          
   
        <View>
          <Image
            source={{uri:"https://pbs.twimg.com/media/F2jKQGMWQAYWg7r.jpg"}}

                style={styles.imagen}
          />
          <Pressable
          style={({ pressed }) => [
            styles.boton, 
            pressed && styles.botonPresionado]}
            hitSlop = {40}
            onPressIn={() => alert('1. onPressIn → dedo apoyado')}
            onPressOut={() => alert('2. onPressOut → dedo levantado')}
            onPress={Instagram}
            title= "Instagram">
            <Text style={styles.textobotom}>Presione Aqui</Text>
          </Pressable>

          <Pressable
          style={({ pressed }) => [
            styles.boton, 
            pressed && styles.botonPresionado]}
            onPress={Instagram}
            title= "Instagram">
            {({ pressed }) => (
              <Text style={styles.textobt}>
                {pressed ? 'No me toques' : 'ya'}
              </Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titulo: {
    flex:1,
    justifyContent: 'Center',
    padding: '48',
    fontSize: 48,
  },
  nombre: {
  fontSize:20,
  justifyContent: "center",
  textAling: "center",
  fontFamily: "Arial",
  fontWeight: "bold",
  padding: 9,
  backgroundColor: "gray"
},
  apellido: {
    fontSize:20,
    justifyContent: "center",
    textAling: "center",
    fontFamily: "Arial",
    fontWeight: "bold",
    padding: 9,
    backgroundColor: "pink"
    
},
  fecha: {
    fontSize:20,
    justifyContent: "center",
    textAling: "center",
    fontFamily: "Arial",
    fontWeight: "bold",
    padding: 9,
    backgroundColor: "gray"
},
  edad: {
    fontSize:20,
    justifyContent: "center",
    textAling: "center",
    fontFamily: "Arial",
    fontWeight: "bold",
    padding: 9,
    backgroundColor: "pink"
},

imagen: {
    width: 300,
    height: 300,
    alignSelf: 'center',
    borderRadius: 8,
    margin: 24
},

boton: {
    backgroundColor: 'gray',
    padding: 4,
    borderRadius: 22,
    alignItems: 'center',
    margin: 20,
    marginBottom: 8
  },

botonPresionado: {
    backgroundColor: 'pink',
    opacity: 0.7,
},
textobt: {
   fontSize:18,
  padding: 4,
  borderRadius:22,
  alignItems:'center',
  margin:17,
  marginBottom:8

},
textobotom: {
  fontSize:18,
  padding: 4,
  borderRadius:22,
  alignItems:'center',
  margin:17,
  marginBottom:8
}

});