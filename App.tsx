import React, { useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { useExchangeStore } from './src/store/useExchangeStore';
import { fetchExchangeRates } from './src/api/exchangeApi';

export default function App() {
  const { rates, lastUpdated, setRates } = useExchangeStore();

  useEffect(() => {
    const updateRates = async () => {
      // 마지막 업데이트 후 24시간이 지났는지 확인
      const isExpired = Date.now() - lastUpdated > 24 * 60 * 60 * 1000;
      
      if (Object.keys(rates).length === 0 || isExpired) {
        console.log('환율 새로고침 중...');
        const newRates = await fetchExchangeRates();
        if (newRates) setRates(newRates);
      }
    };

    updateRates();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>GlobalShopper 실시간 환율</Text>
        <Text>1 달러(USD): {rates['USD'] ? (1 / rates['USD']).toFixed(2) : '로딩중'} 원</Text>
        <Text>100 엔(JPY): {rates['JPY'] ? (100 / rates['JPY']).toFixed(2) : '로딩중'} 원</Text>
        <Text style={styles.footer}>최종 업데이트: {new Date(lastUpdated).toLocaleString()}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20, alignItems: 'center', justifyContent: 'center', flex: 1 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  footer: { marginTop: 20, fontSize: 12, color: '#888' },
});