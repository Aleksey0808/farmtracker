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
import Header from '../components/Header';
import { BarChart } from 'react-native-gifted-charts';
import moment from 'moment'; 
import NewEggModal from '../components/NewEggModal';
import SettingsModal from '../components/SettingsModal';

const { height, width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { eggs, history, addEggs } = useChicken();
  const fonts = useFont();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalSettingsVisible, setModaSettingslVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const totalEggsCount = eggs.reduce((sum, egg) => sum + (egg.count || 0), 0);

const currentMonthName = new Date().toLocaleString('default', { month: 'long' });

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

  const eggsByMonth = Array(12).fill(0);
  eggs.forEach((item) => {
    const monthIndex = moment(item.date).month();
    eggsByMonth[monthIndex] += item.count;
  });

  const hasData = eggsByMonth.some((count) => count > 0);

  const renderEggItem = ({ item }) => (
    <View style={styles.eggItem}>
      <Text style={[styles.eggText, { fontFamily: fonts.regular }]}>
        {moment(item.date).format('MMM D, YYYY')}
      </Text>
      <Text style={[styles.eggText, { fontFamily: fonts.regular }]}>
        {item.count} eggs
      </Text>
    </View>
  );

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        title={require('../../assets/header/homeTitle.png')}
        logo={require('../../assets/header/homeLogo.png')}
        show={false}
        buttonPres={() => setModaSettingslVisible(true)}
      />
      {/* <ScrollView style={{flex: 1}}> */}
      <SafeAreaView style={styles.container}>

        <View style={[styles.wrapperEgg, {height: height < 650 ? 80 : null,}]}>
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

        <View style={styles.recentWrapper}>
          <Text style={[styles.recentText, { fontFamily: fonts.regular }]}>Recent Entries</Text>
          <TouchableOpacity onPress={() => {
            setModalVisible(true)
          }}>
            <Image source={require('../../assets/home/add.png')} />
          </TouchableOpacity>
        </View>

        <View style={[styles.wrapperEgg, { padding: 10, height: height < 650 ? 60 : 180 }]}>
          {eggs.length ? (
              <FlatList
                data={eggs}
                renderItem={renderEggItem}
                keyExtractor={(item, index) => `${item.date}-${index}`}
                style={styles.eggList}
              />
          ) : (
            <Text style={[styles.plugText, { fontFamily: fonts.regular }]}>
              Start collecting and tracking your flock’s progress.
              Tap the ➕ button to log your first egg!
            </Text>
          )}
        </View>

        <View style={{ marginTop: 20, marginLeft: hasData ? -50 : 0, alignItems: 'center', justifyContent: 'center'}}>
          {hasData ? (
            <BarChart
                data={eggsByMonth.map((value, index) => ({
                value,
                label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index],
              }))}
              width={width - 60}
              height={height < 650 ? 120 : 220}
              barWidth={20}
              borderRadius={60}
              frontColor="#FFEDF0"
              yAxisSuffix=" eggs"
              noOfSections={5}
              maxValue={Math.max(...eggsByMonth, 10)}
              showFractionalValues={false}
              barBorderRadius={10}
              backgroundColor="#1B1B1B"
              rulesColor="#555"
              xAxisLabelStyle={{ color: '#FFFFFF', fontSize: 12 }}
              yAxisTextStyle={{ color: '#FFFFFF', fontSize: 12 }}
              style={{ alignSelf: 'center', }}
            />
          ) : (
            <Text style={[styles.plugText, { fontFamily: fonts.regular, marginTop: 20, textAlign: 'center' }]}>
              Your monthly stats will appear here once you start collecting eggs.
            </Text>
          )}
        </View>
        <NewEggModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onDayPress={handleDayPress}
          onSave={handleSave}
        />
        <SettingsModal 
          visible={modalSettingsVisible}
          onClose={() => setModaSettingslVisible(false)}
        />
       
      </SafeAreaView>
       {/* </ScrollView> */}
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
  wrapperEgg: {
    backgroundColor: '#1B1B1B',
    borderRadius: 12,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: '100%',
    // marginBottom: 10,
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
  recentWrapper: {
    width: '100%', 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  recentText: {
    color: "#8D94B9",
    fontSize: 16,
    textAlign: 'left',
  },
  plugText: {
    color: "#fff",
    fontSize: 16,
    textAlign: 'center',
  },
  eggList: {
    width: '100%',
    backgroundColor: '#1B1B1B',
    paddingBottom: 10,
  },
  eggItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomColor: '#8D94B9',
    borderBottomWidth: 1
  },
  eggText: {
    color: '#8D94B9',
    fontSize: 16,
  },
});

export default HomeScreen;