import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import CustomCalendar from '../components/CustomCalendar';

const { height } = Dimensions.get('window');

const NewEggModal = ({ visible, onClose, onDayPress, onSave }) => {
  const fonts = useFont();
  const navigation = useNavigation();
  const [count, setCount] = useState(0)

  const onPlus = () => {
    setCount(prev => prev + 1)
  };

  const onMinus = () => {
    setCount(prev => Math.max(0, prev - 1));
  };

  const handleSave = () => {
    onSave(count); // Передаём count через onSave
    onClose();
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
            <Text style={[styles.title, { fontFamily: fonts.bold }]}>New Egg Entry</Text>
            <Text style={[styles.textCount, { fontFamily: fonts.bold }]}>Number of Eggs:</Text>
          <View style={styles.wrapperCount}>
            <TouchableOpacity style={styles.buttonCount} onPress={onMinus}>
              <Image source={require('../../assets/eggModal/minus.png')} />
            </TouchableOpacity>
            <View style={styles.wrapperTextCount}>
              <Text style={[styles.textCount, { fontFamily: fonts.bold }]}>{count}</Text>
            </View>
            <TouchableOpacity style={styles.buttonCount} onPress={onPlus}>
              <Image source={require('../../assets/eggModal/plus.png')} />
            </TouchableOpacity>
          </View>
          <CustomCalendar onDayPress={onDayPress} />
          <View style={styles.wrapperButton}>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={[styles.textButton, { fontFamily: fonts.bold }]}>Camcel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={[styles.textButton, { fontFamily: fonts.bold }]}>Save</Text>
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
    maxHeight: height * 0.9,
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
  wrapperCount: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20
  },
  buttonCount: {
    
  },
  wrapperTextCount: {
    marginHorizontal: 6,
    backgroundColor: '#272727',
    borderWidth: 1,
    borderColor: '#34385D',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 40,
  },
  textCount: {
    color: '#8D94B9',
    fontSize: 22
  },
  wrapperButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginVertical: 20,
  },
  closeButton: {
    marginTop: 10,
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 12,
  },
  saveButton: {
    marginTop: 10,
    backgroundColor: '#348A4D',
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 12,
  },
  textButton: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default NewEggModal;
