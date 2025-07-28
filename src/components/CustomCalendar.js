import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useFont } from '../context/FontContext';

const CustomCalendar = ({ onDayPress }) => {
  const fonts = useFont();
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const [selectedDate, setSelectedDate] = useState(null)

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayOfMonth }, () => null);

  const changeMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const formatDate = (day) => {
    const date = new Date(currentYear, currentMonth, day);
    return date.toISOString().split('T')[0];
  };

  const renderDay = ({ item }) => {
    if (!item) {
      return <View style={styles.dayEmpty} />;
    }

    const dateString = formatDate(item);
    const isToday = dateString === new Date().toISOString().split('T')[0];
    const isSelected = dateString === selectedDate;

    return (
      <TouchableOpacity
        style={[styles.dayButton, (isToday || isSelected) && styles.dayToday]}
        onPress={() => {
          onDayPress({ dateString });
          setSelectedDate(dateString);
      }}
      >
        <Text
          style={[
            styles.dayText,
            (isToday || isSelected) && styles.dayTextToday,
            { fontFamily: fonts.regular },
          ]}
        >
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => changeMonth(-1)}>
          <Text style={[styles.navText, { fontFamily: fonts.bold }]}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={[styles.headerText, { fontFamily: fonts.bold }]}>
          {currentDate.toLocaleString('default', {
            month: 'long',
            year: 'numeric',
          })}
        </Text>
        <TouchableOpacity onPress={() => changeMonth(1)}>
          <Text style={[styles.navText, { fontFamily: fonts.bold }]}>{'>'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.weekDays}>
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
          <Text
            key={day}
            style={[styles.weekDayText, { fontFamily: fonts.regular }]}
          >
            {day}
          </Text>
        ))}
      </View>

      <FlatList
        data={[...emptyDays, ...days]}
        renderItem={renderDay}
        keyExtractor={(item, index) => index.toString()}
        numColumns={7}
        style={styles.calendar}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1B1B1B',
    borderRadius: 10,
    padding: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  navText: {
    color: '#01A2FF',
    fontSize: 20,
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  weekDayText: {
    color: '#d3d3d9',
    fontSize: 14,
    width: '14.28%',
    textAlign: 'center',
  },
  calendar: {
    flexGrow: 0,
  },
  dayButton: {
    width: '14.28%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayEmpty: {
    width: '14.28%',
    height: 40,
  },
  dayText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 900,
  },
  dayToday: {
    borderWidth: 1,
    borderRadius: 100,
    backgroundColor: '#fff'
  },
  dayTextToday: {
    color: '#000',
    // backgroundColor: '#fff'
  },
});

export default CustomCalendar;