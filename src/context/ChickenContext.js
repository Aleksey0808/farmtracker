import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ChickenContext = createContext();

export const ChickenProvider = ({ children }) => {
  const [eggs, setEggs] = useState([]); 
  const [chickens, setChickens] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [savedEggs, savedChickens, savedHistory] = await Promise.all([
          AsyncStorage.getItem('eggs'),
          AsyncStorage.getItem('chickens'),
          AsyncStorage.getItem('history'),
        ]);
        if (savedEggs !== null) setEggs(JSON.parse(savedEggs));
        if (savedChickens !== null) setChickens(JSON.parse(savedChickens));
        if (savedHistory !== null) setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.log('Error loading chicken data:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await Promise.all([
          AsyncStorage.setItem('eggs', JSON.stringify(eggs)),
          AsyncStorage.setItem('chickens', JSON.stringify(chickens)),
          AsyncStorage.setItem('history', JSON.stringify(history)),
        ]);
      } catch (e) {
        console.log('Error saving chicken data:', e);
      }
    };
    saveData();
  }, [eggs, chickens, history]);

  const addEggs = (date, count) => {
    setEggs((prev) => [...prev, { date, count }]);
  };

  const addChicken = (chicken) => {
    setChickens((prev) => [...prev, { ...chicken, id: Date.now().toString() }]);
  };

const updateChicken = (id, newData) => {
  setChickens((prev) =>
    prev.map((c) => {
      if (c.id === id) {
        const filteredData = Object.fromEntries(
          Object.entries(newData).filter(([_, value]) => value !== null && value !== undefined && value !== '')
        );
        return { ...c, ...filteredData };
      }
      return c;
    })
  );
};

  const removeChicken = (id) => {
    setChickens((prev) => prev.filter((c) => c.id !== id));
  };

  const addHistory = (record) => {
    setHistory((prev) => [...prev, { ...record, id: Date.now().toString() }]);
  };

  return (
    <ChickenContext.Provider
      value={{
        eggs,
        chickens,
        history,
        addEggs,
        addChicken,
        updateChicken,
        removeChicken,
        addHistory,
      }}
    >
      {children}
    </ChickenContext.Provider>
  );
};

export const useChicken = () => useContext(ChickenContext);
