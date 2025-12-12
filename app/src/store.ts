import AsyncStorage from '@react-native-async-storage/async-storage';
import { FamilyProfile } from './types';

const PROFILE_KEY = 'peacekeeper_family_profile';

export const saveProfile = async (profile: FamilyProfile): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(profile);
    await AsyncStorage.setItem(PROFILE_KEY, jsonValue);
  } catch (e) {
    console.error('Failed to save profile', e);
  }
};

export const getProfile = async (): Promise<FamilyProfile | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(PROFILE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Failed to fetch profile', e);
    return null;
  }
};
