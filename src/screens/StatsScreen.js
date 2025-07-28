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
import { BarChart } from 'react-native-gifted-charts';
import moment from 'moment'; 
import SettingsModal from '../components/SettingsModal';

const { height, width } = Dimensions.get('window');

const StatsScreen = ({ navigation }) => {
  const { eggs, history, addEggs } = useChicken();
  const fonts = useFont();
  const [modalVisible, setModalVisible] = useState(false);
  const [sortOrder, setSortOrder] = useState('desc'); 
  const [modalSettingsVisible, setModaSettingslVisible] = useState(false);

  const handleSortToggle = () => {
    setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
  };

  const sortedEggs = [...eggs].sort((a, b) => { 
    const dateA = moment(a.date).valueOf();
    const dateB = moment(b.date).valueOf();
    return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
  });

  const totalEggsCount = eggs.reduce((sum, egg) => sum + (egg.count || 0), 0);

const currentMonthName = new Date().toLocaleString('default', { month: 'long' });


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
        title={require('../../assets/header/healthTitle.png')}
        logo={require('../../assets/header/healthLogo.png')}
        show={false}
        buttonPres={() => setModaSettingslVisible(true)}
      />
      <SafeAreaView style={styles.container}>
       <View style={{ marginTop: 20, marginLeft: -50, alignItems: 'center', justifyContent: 'center'}}>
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
                   <Text style={[styles.plugText, { fontFamily: fonts.regular, marginTop: 20 }]}>
                     Your monthly stats will appear here once you start collecting eggs.
                   </Text>
                 )}
               </View>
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
        <View style={[styles.wrapperEgg, { padding: 10, height: height < 650 ? 120 : 220 }]}>
          {eggs.length ? (
              <FlatList
                data={sortedEggs}
                renderItem={renderEggItem}
                keyExtractor={(item, index) => `${item.date}-${index}`}
                style={styles.eggList}
                // contentContainerStyle={{height: height < 650 ? 120 : 220,}}
              />
          ) : (
            <Text style={[styles.plugText, { fontFamily: fonts.regular }]}>
              Start collecting and tracking your flock’s progress.
              Tap the ➕ button to log your first egg!
            </Text>
          )}
        </View>
        <SettingsModal 
          visible={modalSettingsVisible}
          onClose={() => setModaSettingslVisible(false)}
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
  wrapperEgg: {
    backgroundColor: '#1B1B1B',
    borderRadius: 12,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: '100%',
    // marginTop: 20,
  },
  dateText: {
    color: "#8D94B9",
    fontSize: 22,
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
  eggList: {
    width: '100%',
    backgroundColor: '#1B1B1B'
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
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  }
});

export default StatsScreen;