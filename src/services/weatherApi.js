import axios from 'axios';

const API_KEY = '22069870c55b4fd4b1e123007261802';
const BASE_URL = 'https://api.weatherapi.com/v1';

export const fetchCurrentWeather = async (location) => {
  try {
    const response = await axios.get(`${BASE_URL}/current.json`, {
      params: {
        key: API_KEY,
        q: location,
        aqi: 'no'
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error?.message || 'Failed to fetch current weather');
  }
};

export const fetchHistoricalWeather = async (location, date) => {
  try {
    const response = await axios.get(`${BASE_URL}/history.json`, {
      params: {
        key: API_KEY,
        q: location,
        dt: date
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error?.message || 'Failed to fetch historical weather');
  }
};

export const fetchMarineWeather = async (location) => {
  try {
    const response = await axios.get(`${BASE_URL}/marine.json`, {
      params: {
        key: API_KEY,
        q: location,
        days: 1
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error?.message || 'Failed to fetch marine weather');
  }
};
