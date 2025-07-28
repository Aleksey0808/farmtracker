import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
      <ImageBackground
        source={require('../../assets/background.png')}
        style={styles.backgroundImg}
      >
        <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{flex: 1,}}>
      <SafeAreaView style={styles.container}>
    
        <Text style={[styles.title, {fontFamily: fonts.regular }]}>Welcome to Your Flock!</Text>
         <Image style={{marginTop: -20}} source={require('../../assets/welcome/image.png')} />
        <View style={styles.wrapperText}>
          <Text style={[styles.text, {fontFamily: fonts.regular }]}>
            Keep track of all your chickens in one place. Add each hen with her name, 
            breed, age, and productivity to easily monitor their performance. 
            Tap any chicken to view more details or update her info. 
            Whether you're managing one hen or a whole coop, this screen helps 
            you stay organized and make sure your flock stays healthy and happy.
          </Text>
        </View>
          <TouchableOpacity style={styles.startButton} onPress={() =>  {
              navigation.navigate('Home');
          }
        }>
          <Image source={require('../../assets/welcome/start.png')} />
          </TouchableOpacity>
        
      </SafeAreaView>
        </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 32,
    color: '#fff',
    textAlign: 'center',
    marginBottom: -40,
    fontWeight: 900,
  },
  wrapperText: {
    backgroundColor: '#1B1B1B',
    padding: 10,
    borderRadius: 12,
    marginTop: -80,
  },
  text: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  startButton: {
    marginTop: 20,
  },
});

export default WelcomeScreen;