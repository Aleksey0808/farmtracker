import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
  Image,
  TextInput
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const { height } = Dimensions.get('window');

const NewChickenModal = ({ visible, onClose, onSave }) => {
  const fonts = useFont();
  const navigation = useNavigation();
  const [selectedChicken, setSelectedChicken] = useState(null);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [productivity, setProductivity] = useState('');

  const chickensLogo = [
    {id: 1, logo: require('../../assets/chickenModal/chicken1.png')},
    {id: 2, logo: require('../../assets/chickenModal/chicken2.png')},
    {id: 3, logo: require('../../assets/chickenModal/chicken3.png')},
    {id: 4, logo: require('../../assets/chickenModal/chicken4.png')},
    {id: 5, logo: require('../../assets/chickenModal/chicken5.png')},
  ]

  const handleSave = () => {
    if (selectedChicken && name && age && productivity) {
      onSave({ logo: selectedChicken.id, name, age: parseInt(age), productivity: parseFloat(productivity) });
      setSelectedChicken(null);
      setName('');
      setAge('');
      setProductivity('');
    }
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
            <Text style={[styles.title, { fontFamily: fonts.bold }]}>Add New Hen</Text>
            <Text style={[styles.textInput, { fontFamily: fonts.bold }]}>Photo</Text>
            <View style={styles.chickenLogoContainer}>
            {chickensLogo.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.chickenLogoButton, selectedChicken?.id === item.id && styles.chickenLogoSelected]}
                onPress={() => setSelectedChicken(item)}
              >
                <Image source={item.logo} style={styles.chickenLogo} />
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.wrapperInput}>
          <Text style={[styles.textInput, { fontFamily: fonts.bold }]}>Name</Text>
          <TextInput
            style={[styles.input, { fontFamily: fonts.regular }]}
            value={name}
            onChangeText={setName}
            placeholder="Name"
            placeholderTextColor="#8D94B9"
          />
          </View>
          <View style={styles.wrapperInput}>
          <Text style={[styles.textInput, { fontFamily: fonts.bold }]}>Age</Text>
          <TextInput
            style={[styles.input, { fontFamily: fonts.regular }]}
            value={age}
            onChangeText={setAge}
            placeholder="0"
            placeholderTextColor="#8D94B9"
            keyboardType="numeric"
          />
           <Text style={[styles.textInput, { fontFamily: fonts.bold }]}>years</Text>
          </View>
          <View style={styles.wrapperInput}>
          <Text style={[styles.textInput, { fontFamily: fonts.bold }]}>Productivity</Text>
          <TextInput
            style={[styles.input, { fontFamily: fonts.regular }]}
            value={productivity}
            onChangeText={setProductivity}
            placeholder="0"
            placeholderTextColor="#8D94B9"
            keyboardType="numeric"
          />
          <Text style={[styles.textInput, { fontFamily: fonts.bold }]}>%</Text>
          </View>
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
  wrapperInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%'
  },
  textInput: {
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
  chickenLogoContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginVertical: 10,
  },
  chickenLogoSelected: {
    borderColor: '#fff',
    borderWidth: 1,
    borderRadius: 8,
    padding: 4,
  },
  chickenLogo: {
    height: 55,
    width: 55
  },
  input: {
    backgroundColor: '#272727',
    borderWidth: 1,
    borderColor: '#34385D',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 20,
    color: '#FFFFFF',
    fontSize: 16,
    marginVertical: 10,
    width: 140,
  },
});

export default NewChickenModal;
