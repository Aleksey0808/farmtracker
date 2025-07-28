import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList  
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChicken } from '../context/ChickenContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';
import ModalEdit from '../components/ModalEdit';

const screenWidth = Dimensions.get('window').width;

const HealthScreen = ({ navigation }) => {
  const { eggs, chickens, addHistory, history } = useChicken(); 
  const fonts = useFont();
  const [modalEditVisible, setModalEditVisible] = useState(false);
  // console.log('history', history)

  const handleHistory = (historyData) => {
    // console.log('chickenData', chickenData)
      addHistory(historyData); 
  };

  const renderChickensItem = ({ item }) => {
    // console.log('item', item)
    return(
    <View style={styles.chickensItem}>
      <View style={[styles.lastWrapper, {backgroundColor: '#252525'}]}> 
          <Text style={styles.todayText}>Today’s Summary</Text>
        <View style={styles.wrapperText}>
            <Text style={styles.todayText}>🥕  fed:</Text>
            <Text style={styles.todayText}>{item.date ? item.date : ''}</Text>
        </View>
        <View style={styles.wrapperText}>
            <Text style={styles.todayText}>💧 Water:</Text>
            <Text style={styles.todayText}>{item.water ? item.water : ''}</Text>
        </View>
        <View style={styles.wrapperText}>
            <Text style={styles.todayText}>💊 Medications:</Text>
            <Text style={styles.todayText}>{item.medications ? item.medications : ''}</Text>
        </View>
        <View style={styles.wrapperText}>
            <Text style={styles.todayText}>🧼 Coop Cleaned: </Text>
            <Text style={styles.todayText}>{item.coopCleaned ? item.coopCleaned : ''}</Text>
        </View>
        <View style={styles.wrapperText}>
            <Text style={styles.todayText}>🧼 Description: </Text>
            <Text style={styles.todayText}>{item.description ? item.description : ''}</Text>
        </View>
      </View>
    </View>
    )
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        title={require('../../assets/header/healthTitle.png')}
        logo={require('../../assets/header/healthLogo.png')}
        show={true}
        buttonPres={() => setModalEditVisible(true)}
      />
      <SafeAreaView style={styles.container}>
        <View style={styles.lastWrapper}> 
            <Text style={styles.lastText}>Today’s Summary</Text>
          <View style={styles.wrapperText}>
              <Text style={styles.lastText}>🥕  fed:</Text>
              <Text style={styles.lastText}>{chickens[0]?.date ? chickens[0]?.date : ''}</Text>
          </View>
          <View style={styles.wrapperText}>
              <Text style={styles.lastText}>💧 Water:</Text>
              <Text style={styles.lastText}>{chickens[0]?.water ? chickens[0]?.water : ''}</Text>
          </View>
          <View style={styles.wrapperText}>
              <Text style={styles.lastText}>💊 Medications:</Text>
              <Text style={styles.lastText}>{chickens[0]?.medications ? chickens[0]?.medications : ''}</Text>
          </View>
          <View style={styles.wrapperText}>
              <Text style={styles.lastText}>🧼 Coop Cleaned: </Text>
              <Text style={styles.lastText}>{chickens[0]?.coopCleaned ? chickens[0]?.coopCleaned : ''}</Text>
          </View>
        </View>
        <FlatList
          data={[...chickens, ...history]}
          renderItem={renderChickensItem}
          keyExtractor={(item, index) => `${item.date}-${index}`}
          contentContainerStyle={{ paddingBottom: 100 }}
          style={styles.chickenList}
        />
        <ModalEdit
          visible={modalEditVisible}
          onClose={() => setModalEditVisible(false)}
          onSave={handleHistory}
        />
      </SafeAreaView>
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
    marginTop: -40,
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
  lastText: {
    fontSize: 16,
    color: '#fff',
  },
  chickenList: {
     width: '100%',
     marginTop: 20,
     backgroundColor: '#070B16',
     padding: 20,
     borderRadius: 12,
  },
  chickensItem: {
   marginBottom: 10,
  },
  todayText: {
    fontSize: 12,
    color: '#fff',
  },
});

export default HealthScreen;