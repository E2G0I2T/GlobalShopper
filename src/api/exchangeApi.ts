import axios from 'axios';
import { EXCHANGE_RATE_API_KEY } from '@env';

const BASE_URL = `https://v6.exchangerate-api.com/v6/${EXCHANGE_RATE_API_KEY}/latest`;

export const fetchExchangeRates = async (base = 'KRW') => {
  try {
    const response = await axios.get(`${BASE_URL}/${base}`);
    if (response.data.result === 'success') {
      return response.data.conversion_rates;
    }
    throw new Error('환율 데이터 로드 실패');
  } catch (error) {
    console.error('Exchange API Error:', error);
    return null;
  }
};