import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
  Image,
  Linking
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const { height } = Dimensions.get('window');

const SettingsModal = ({ visible, onClose }) => {
  const fonts = useFont();
  const navigation = useNavigation();

  const handlePolicy = () => {
    Linking.openURL('https://gugrstock.digital/farmtracker-policy');
  };

  const handleTerms = () => {
    Linking.openURL('https://gugrstock.digital/farmtracker-terms');
  };
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />
        <View style={styles.modalContent}>
          <TouchableOpacity style={styles.close} onPress={onClose}>
            <Image source={require('../../assets/eggModal/close.png')} />
          </TouchableOpacity>
            <Text style={[styles.title, { fontFamily: fonts.bold }]}>Settings</Text>
          <View style={styles.wrapperLink}>
            <TouchableOpacity
            onPress={() => {
              handlePolicy()
            }}
          >
              <Image source={require('../../assets/settings/policy.png')} />
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => {
                  handleTerms()
                }}
              >
              <Image source={require('../../assets/settings/terms.png')} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.67)',
  },
  modalContent: {
    backgroundColor: '#1B1B1B',
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    maxHeight: height * 0.7,
  },
  close: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 20,
  },
  wrapperLink: {
    width: '80%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 10,
    marginBottom: 40,
    gap: 20,
  },
});

export default SettingsModal;
