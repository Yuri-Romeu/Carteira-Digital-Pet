// utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const PETS_KEY = '@pets_v2';
const TUTOR_KEY = '@tutor_v1';

export async function loadPets() {
     const raw = await AsyncStorage.getItem(PETS_KEY);
     return raw ? JSON.parse(raw) : [];
}
export async function savePets(pets) {
     await AsyncStorage.setItem(PETS_KEY, JSON.stringify(pets));
}
export async function addPet(pet) {
     const list = await loadPets();
     list.push(pet);
     await savePets(list);
}
export async function updatePet(updated) {
     const list = await loadPets();
     const newList = list.map(p => (p.id === updated.id ? updated : p));
     await savePets(newList);
}
export async function removePet(id) {
     const list = await loadPets();
     const newList = list.filter(p => p.id !== id);
     await savePets(newList);
}

export async function saveTutor(tutor) {
     await AsyncStorage.setItem(TUTOR_KEY, JSON.stringify(tutor));
}
export async function loadTutor() {
     const raw = await AsyncStorage.getItem(TUTOR_KEY);
     return raw ? JSON.parse(raw) : null;
}
export async function clearAll() {
     await AsyncStorage.removeItem(PETS_KEY);
     await AsyncStorage.removeItem(TUTOR_KEY);
}
