import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChicken } from '../context/ChickenContext';
import { useFont } from '../context/FontContext';
import NewEggModal from '../components/NewEggModal';
import ModalEdit from '../components/ModalEdit';

const screenWidth = Dimensions.get('window').width;

const ChickenInfoScreen = ({ navigation, route }) => {
  const { eggs, chickens, addEggs, addChicken, updateChicken, removeChicken } = useChicken();
  const fonts = useFont();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalEditVisible, setModalEditVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [category, setCategory] = useState('');
  const { chicken } = route.params
  // console.log('chicken', chicken)
  const totalEggsCount = eggs.reduce((sum, egg) => sum + (egg.count || 0), 0);
  const updatedChicken = chickens.find((c) => c.id === chicken.id) || {};

  const currentMonthName = new Date().toLocaleString('default', { month: 'long' });

  const chickensLogo = [
    {id: 1, logo: require('../../assets/chickenModal/chicken1.png')},
    {id: 2, logo: require('../../assets/chickenModal/chicken2.png')},
    {id: 3, logo: require('../../assets/chickenModal/chicken3.png')},
    {id: 4, logo: require('../../assets/chickenModal/chicken4.png')},
    {id: 5, logo: require('../../assets/chickenModal/chicken5.png')},
  ]

  const categories = ['Healthy', 'Needs Attention', 'Warning', 'Medicated', 'Under Observation', 'Critical'];

  const logoSource = typeof chicken.logo === 'number' ? chickensLogo[chicken.logo] : chicken.logo;

  const handleDayPress = (day) => {
    setSelectedDate(day.dateString); 
    // console.log('Selected day:', day);
  };

  const handleSave = (count) => {
    if (selectedDate && count > 0) {
      console.log('save eggs')
      addEggs(selectedDate, count); 
    }
  };

  const handleEdit = (chickenData) => {
    // console.log('chickenData', chickenData)
      updateChicken(chicken.id, chickenData); 
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.header}> 
        <View style={styles.wrapperBack}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/header/back.png')} />
          </TouchableOpacity>
          <Text style={[styles.chickenText, { fontFamily: fonts.regular }]}>{chicken.name}</Text>
        </View>
        <TouchableOpacity onPress={() => {
          removeChicken(chicken.id);
          navigation.goBack()
        }
        } >
          <Text style={[styles.delete, { fontFamily: fonts.regular }]}>Delete</Text>
        </TouchableOpacity>
      </View>
        <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{flex: 1,}}>
      <SafeAreaView style={styles.container}>
     <View style={styles.chickenItem}>
      <Image source={logoSource?.logo} style={styles.chickenLogo} />
      <View>
        <Text style={[styles.chickenText, { fontFamily: fonts.regular }]}>
          Name: {chicken.name}
        </Text>
        <Text style={[styles.chickenText, { fontFamily: fonts.regular }]}>
          Age: {chicken.age} years
        </Text>
        <Text style={[styles.chickenText, { fontFamily: fonts.regular }]}>
          Productivity: {chicken.productivity}%
        </Text>
        </View>
      </View>
      <View style={styles.wrapper}>
         <Image source={require('../../assets/chickenInfo/healthTitle.png')} />
         <View>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <Text style={styles.dropdownText}>{category || 'Select Category'}</Text>
            <Image source={require('../../assets/chickenInfo/arrow.png')} />
          </TouchableOpacity>

          {showDropdown && (
            <FlatList
              data={categories}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => {
                    setCategory(item);
                    setShowDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              )}
              style={styles.dropdownList}
            />
          )}
          </View>
      </View>
       <View style={styles.wrapper}>
          <Image source={require('../../assets/chickenInfo/lastTitle.png')} />
          <TouchableOpacity
            onPress={() => {
              setModalEditVisible(true)
            }}
          >
            <Image source={require('../../assets/chickenInfo/edit.png')} />
          </TouchableOpacity>
       </View>
       <View style={styles.lastWrapper}> 
        <View style={styles.wrapperText}>
            <Text style={styles.dropdownItemText}>🥕  fed:</Text>
            <Text style={styles.dropdownItemText}>{updatedChicken?.date ? updatedChicken.date : ''}</Text>
        </View>
        <View style={styles.wrapperText}>
            <Text style={styles.dropdownItemText}>💧 Water:</Text>
            <Text style={styles.dropdownItemText}>{updatedChicken?.water ? updatedChicken.water : ''}</Text>
        </View>
        <View style={styles.wrapperText}>
            <Text style={styles.dropdownItemText}>💊 Medications:</Text>
            <Text style={styles.dropdownItemText}>{updatedChicken?.medications ? updatedChicken.medications : ''}</Text>
        </View>
        <View style={styles.wrapperText}>
            <Text style={styles.dropdownItemText}>🧼 Coop Cleaned: </Text>
            <Text style={styles.dropdownItemText}>{updatedChicken?.coopCleaned ? updatedChicken.coopCleaned : ''}</Text>
        </View>
         <View style={styles.wrapperText}>
            <Text style={styles.dropdownItemText}>Description: </Text>
            <Text style={styles.dropdownItemText}>{updatedChicken?.description ? updatedChicken.description : ''}</Text>
        </View>
       </View>
        <View style={styles.wrapper}>
          <Image source={require('../../assets/chickenInfo/eggsTitle.png')} />
          <TouchableOpacity
            onPress={() => {
              setModalVisible(true)
            }}
          >
            <Image source={require('../../assets/chickenInfo/add.png')} />
          </TouchableOpacity>
       </View>
        <View style={styles.wrapperEgg}>
            <Image source={require('../../assets/home/egg.png')} />
            <View>
              <Text style={[styles.dateText, { fontFamily: fonts.regular }]}>{eggs.length ? currentMonthName : 'No Eggs Yet!'}</Text>
            <View style={styles.wrapperCount}>
              <Text style={[styles.eggsText, { fontFamily: fonts.regular }]}>
                {eggs.length ? totalEggsCount : 0}
              </Text>
              <Text style={[styles.dateText, { fontFamily: fonts.regular }]}>Eggs Collected</Text>
            </View>
          </View>
        </View>
       <NewEggModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onDayPress={handleDayPress}
          onSave={handleSave}
        />
        <ModalEdit
          visible={modalEditVisible}
          onClose={() => setModalEditVisible(false)}
          onSave={handleEdit}
        />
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
    padding: 20,
    alignItems: 'center',
    marginTop: -60,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    marginTop: 40,
    zIndex: 999,
  },
  wrapperBack: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  delete: {
    fontSize: 12,
    color: '#FF3B30'
  },
  chickenItem: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#1B1B1B',
    borderRadius: 12,
    marginBottom: 8,
  },
  chickenLogo: {
    marginRight: 12,
  },
  chickenText: {
    color: '#FFFFFF',
    fontSize: 16
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#AE002A',
    borderRadius: 40,
    padding: 15,
    width: 170,
    // gap: 20,

  },
  dropdownText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#fff',
  },
  dropdownList: {
    position: 'absolute',
    top: 50,
    backgroundColor: '#AE002A',
    borderRadius: 40,
    borderWidth: 1,
    borderColor: '#3baf7c',
    maxHeight: 200,
    marginBottom: 10,
    zIndex: 999,
  },
  dropdownItem: {
    padding: 12,
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#fff',
  },
  lastWrapper: {
    width: '100%',
    backgroundColor: '#070B16',
    borderRadius: 12,
    padding: 10,
    gap: 10,
  },
  wrapperText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
    wrapperEgg: {
    backgroundColor: '#1B1B1B',
    borderRadius: 12,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: '100%',
    marginBottom: 20,
  },
    dateText: {
    color: "#8D94B9",
    fontSize: 18,
  },
  wrapperCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  eggsText: {
    color: "#fff",
    fontSize: 32,
  },
});

export default ChickenInfoScreen;