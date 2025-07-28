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
// import { BarChart } from 'react-native-chart-kit';
import moment from 'moment'; 
import NewChickenModal from '../components/NewChickenModal';

const screenWidth = Dimensions.get('window').width;

const FlockScreen = ({ navigation }) => {
  const { chickens, addChicken, } = useChicken();
  const fonts = useFont();
  const [modalVisible, setModalVisible] = useState(false);
  const [sortOrder, setSortOrder] = useState('desc'); 
  console.log('chickens', chickens)


  const handleSortToggle = () => {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    };
  
  const sortedChickens = [...chickens].sort((a, b) =>
  sortOrder === 'desc' ? b.age - a.age : a.age - b.age
);

  const chickensLogo = [
    {id: 1, logo: require('../../assets/chickenModal/chicken1.png')},
    {id: 2, logo: require('../../assets/chickenModal/chicken2.png')},
    {id: 3, logo: require('../../assets/chickenModal/chicken3.png')},
    {id: 4, logo: require('../../assets/chickenModal/chicken4.png')},
    {id: 5, logo: require('../../assets/chickenModal/chicken5.png')},
  ]

  const handleSave = (chickenData) => {
      // console.log(chickenData)
      addChicken(chickenData); 
    
  };

const renderChickenItem = ({ item }) => {
    // console.log('item.logo', item.logo)
    const logoSource = typeof item.logo === 'number' ? chickensLogo.find(l => l.id === item.logo) : item.logo;

    // console.log('logoSource', logoSource)
  return(
    <TouchableOpacity onPress={() => navigation.navigate('ChickenInfo', {chicken: item})} style={styles.chickenItem}>
      <Image source={logoSource?.logo} style={styles.chickenLogo} />
      <View>
        <Text style={[styles.chickenText, { fontFamily: fonts.regular }]}>
          Name: {item.name}
        </Text>
        <Text style={[styles.chickenText, { fontFamily: fonts.regular }]}>
          Age: {item.age} years
        </Text>
        <Text style={[styles.chickenText, { fontFamily: fonts.regular }]}>
          Productivity: {item.productivity}%
        </Text>
      </View>
    </TouchableOpacity>
  )
};

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        title={require('../../assets/header/flockTitle.png')}
        logo={require('../../assets/header/flockLogo.png')}
        show={true}
        buttonPres={() => setModalVisible(true)}
      />
      <SafeAreaView style={styles.container}>
        {chickens.length &&
         <View style={styles.wrapperSort}>
            <Text style={[styles.sortText, { fontFamily: fonts.regular }]}>
              Result
            </Text>
          <TouchableOpacity onPress={handleSortToggle} style={styles.sortButton}>
            <Text style={[styles.sortText, { fontFamily: fonts.regular }]}>
              Sort By
            </Text>
            <Image source={require('../../assets/sort.png')} />
          </TouchableOpacity>
        </View>
        }
        {chickens.length ?
        <>
        <FlatList
          data={sortedChickens}
          renderItem={renderChickenItem}
          keyExtractor={(item, index) => `${item.date}-${index}`}
          style={styles.chickenList}
        />
        </>
        :
        <>
         <Text style={[styles.textEmpty, { fontFamily: fonts.regular }]}>  No Chickens Yet!</Text>
          <Text style={[styles.textEmpty, { fontFamily: fonts.regular }]}>
            Your flock is waiting to grow.
            Tap the ➕ button to add your first chicken!
          </Text>
        </>
        }
        <NewChickenModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onSave={handleSave}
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
    justifyContent: 'center',
    marginTop: -40,
  },
  chickenList: {
    width: '100%',
  },
  chickenItem: {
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
  textEmpty: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center'
  },
  wrapperSort: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  sortText: {
    color: "#A6A7BD",
    fontSize: 14,
    textAlign: 'center',    
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  }
});

export default FlockScreen;