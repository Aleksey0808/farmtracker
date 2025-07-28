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
import { useChicken } from '../context/ChickenContext';

const { height } = Dimensions.get('window');

const ModalEdit = ({ visible, onClose, onSave }) => {
  const { chickens, addChicken, updateChicken, removeChicken } = useChicken();
  const fonts = useFont();
  const navigation = useNavigation();
  const [date, setDate] = useState('');
  const [water, setWater] = useState(null);
  const [coopCleaned, setCoopCleaned] = useState(null);
  const [medications, setMedications] = useState(null);
  const [description, setDescription] = useState('');

  const waterOptions = [
    { id: 'empty', image: require('../../assets/modalEdit/water/empty.png') },
    { id: 'full', image: require('../../assets/modalEdit/water/full.png') },
    { id: 'low', image: require('../../assets/modalEdit/water/low.png') },
  ];

  const medicationsOptions = [
    { id: 'no', image: require('../../assets/modalEdit/medications/no.png') },
    { id: 'yes', image: require('../../assets/modalEdit/medications/yes.png') },
  ];

  const handleSave = () => {
    onSave({ date, water, coopCleaned, medications, description });
    setDate('');
    setWater(null);
    setCoopCleaned('');
    setMedications(null);
    setDescription('');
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
          <Text style={[styles.title, { fontFamily: fonts.bold }]}>Edit Entry</Text>
          <Text style={[styles.label, { fontFamily: fonts.bold }]}>Date</Text>
          <TextInput
            style={[styles.input, { fontFamily: fonts.regular }]}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#8D94B9"
          />
          <Text style={[styles.label, { fontFamily: fonts.bold }]}>Water</Text>
          <View style={styles.optionContainer}>
            {waterOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[styles.optionButton, water === option.id && styles.optionSelected]}
                onPress={() => setWater(option.id)}
              >
                <Image source={option.image} style={styles.optionImage} />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[styles.label, { fontFamily: fonts.bold }]}>Coop Cleaned</Text>
          <View style={styles.optionContainer}>
            {medicationsOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[styles.optionButton, coopCleaned === option.id && styles.optionSelected]}
                onPress={() => setCoopCleaned(option.id)}
              >
                <Image source={option.image} style={styles.optionImage} />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[styles.label, { fontFamily: fonts.bold }]}>Medications</Text>
          <View style={styles.optionContainer}>
            {medicationsOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[styles.optionButton, medications === option.id && styles.optionSelected]}
                onPress={() => setMedications(option.id)}
              >
                <Image source={option.image} style={styles.optionImage} />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[styles.label, { fontFamily: fonts.bold }]}>Description</Text>
          <TextInput
            style={[styles.input, { fontFamily: fonts.regular }]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter description"
            placeholderTextColor="#8D94B9"
            multiline
          />
          <View style={styles.wrapperButton}>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={[styles.textButton, { fontFamily: fonts.bold }]}>Cancel</Text>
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
    maxHeight: height * 1,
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
  label: {
    color: '#8D94B9',
    fontSize: 18,
    marginTop: 10,
    marginBottom: 5,
    width: '100%',
    textAlign: 'left',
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
    marginBottom: 10,
    width: '100%',
  },
  optionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  optionButton: {
    padding: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#34385D',
  },
  optionSelected: {
    borderColor: '#01A2FF',
    backgroundColor: '#272727',
  },
  optionImage: {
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

export default ModalEdit;
