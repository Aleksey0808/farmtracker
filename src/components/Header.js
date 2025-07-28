import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const Header = ({ title, navigation, logo, show, buttonPres }) => {
  const fonts = useFont();

  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.title} onPress={() =>  {
  
          }
        }>
          <Image source={title} />
        </TouchableOpacity>
          <Image style={styles.logo} source={logo} />
        <TouchableOpacity style={styles.button} onPress={() =>  {
          buttonPres();
          }
        }>
          {show ?
            <Image source={require('../../assets/header/add.png')} />
          :
            <Image source={require('../../assets/header/settings.png')} />
          }
        </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 999,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
});

export default Header;
