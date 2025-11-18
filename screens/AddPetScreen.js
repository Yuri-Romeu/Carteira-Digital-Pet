// screens/AddPetScreen.js

import React, { useState } from 'react';
import {
     View,
     Text,
     TextInput,
     TouchableOpacity,
     StyleSheet,
     ScrollView,
     Platform,
     Alert,
     Image,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import { addPet } from '../utils/storage';
import calculateAge from '../utils/calculateAge';
import cachorro from '../assets/bulldog-1047518_1280.jpg';

export default function AddPetScreen({ navigation }) {
     const [name, setName] = useState('');
     const [species, setSpecies] = useState('Cachorro');
     const [birthDate, setBirthDate] = useState(null);
     const [showDate, setShowDate] = useState(false);
     const [weight, setWeight] = useState('5');
     const [food, setFood] = useState('200');
     const [image, setImage] = useState(null);

     const pickImage = async (mode = 'gallery') => {
          try {
               const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
               if (!perm.granted)
                    return Alert.alert('Permissão necessária', 'Permissão de galeria negada');
               let result;
               if (mode === 'camera') {
                    const camPerm = await ImagePicker.requestCameraPermissionsAsync();
                    if (!camPerm.granted)
                         return Alert.alert('Permissão necessária', 'Permissão de câmera negada');
                    result = await ImagePicker.launchCameraAsync({
                         quality: 0.6,
                         base64: false,
                         allowsEditing: true,
                    });
               } else {
                    result = await ImagePicker.launchImageLibraryAsync({
                         quality: 0.6,
                         base64: false,
                         allowsEditing: true,
                    });
               }
               if (!result.canceled && result.assets?.length > 0) {
                    setImage(result.assets[0].uri);
               }
          } catch (e) {
               console.log('image error', e);
          }
     };

     const onChangeDate = (e, d) => {
          setShowDate(false);
          if (e.type === 'dismissed') return;
          setBirthDate(d || birthDate);
     };

     const save = async () => {
          if (!name.trim()) return Alert.alert('Nome obrigatório');
          const newPet = {
               id: `${Date.now()}`,
               name: name.trim(),
               species,
               birthDate: birthDate ? birthDate.toISOString() : null,
               weight: Number(weight),
               foodGrams: Number(food),
               image: image || cachorro,
               vaccines: [],
               meds: [],
               reminders: [],
               notes: '',
          };
          await addPet(newPet);
          navigation.navigate('Main', { screen: 'PetList' });
     };

     return (
          <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
               <Text style={styles.title}>Cadastrar Pet</Text>

               <Text style={styles.label}>Foto</Text>

               <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                    <TouchableOpacity style={styles.photoBtn} onPress={() => pickImage('camera')}>
                         <Text style={styles.photoText}>Câmera</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                         style={[styles.photoBtn, { marginLeft: 8 }]}
                         onPress={() => pickImage('gallery')}
                    >
                         <Text style={styles.photoText}>Galeria</Text>
                    </TouchableOpacity>
               </View>

               {image && (
                    <Image
                         source={{ uri: image }}
                         style={{ width: 120, height: 120, borderRadius: 12, marginBottom: 12 }}
                    />
               )}

               <Text style={styles.label}>Nome</Text>

               <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    placeholder="Ex: Bella"
               />

               <Text style={styles.label}>Espécie</Text>

               <View style={styles.pickerWrap}>
                    <Picker
                         dropdownIconColor="#000"
                         style={{ color: '#000' }}
                         selectedValue={species}
                         onValueChange={v => setSpecies(v)}
                    >
                         <Picker.Item label="Cachorro" value="Cachorro" style={{ color: '#000' }} />
                         <Picker.Item label="Gato" value="Gato" style={{ color: '#000' }} />
                         <Picker.Item label="Outro" value="Outro" style={{ color: '#000' }} />
                    </Picker>
               </View>

               <Text style={styles.label}>Data de nascimento</Text>

               <TouchableOpacity style={styles.dateBtn} onPress={() => setShowDate(true)}>
                    <Text>{birthDate ? birthDate.toLocaleDateString() : 'Selecionar data'}</Text>
               </TouchableOpacity>

               {showDate && (
                    <DateTimePicker
                         value={birthDate || new Date()}
                         mode="date"
                         display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                         onChange={onChangeDate}
                         maximumDate={new Date()}
                    />
               )}
               <Text style={{ color: '#6b6b6b', marginTop: 6 }}>
                    Idade: {birthDate ? calculateAge(birthDate.toISOString()) : '—'}
               </Text>

               <Text style={styles.label}>Peso (kg)</Text>

               <View style={styles.pickerWrap}>
                    <Picker
                         dropdownIconColor="#000"
                         style={{ color: '#000' }}
                         selectedValue={weight}
                         onValueChange={v => setWeight(v)}
                    >
                         {Array.from({ length: 80 }).map((_, i) => (
                              <Picker.Item
                                   key={i}
                                   label={`${i + 1} kg`}
                                   value={`${i + 1}`}
                                   style={{ color: '#000' }}
                              />
                         ))}
                    </Picker>
               </View>

               <Text style={styles.label}>Ração (g/dia)</Text>

               <View style={styles.pickerWrap}>
                    <Picker
                         dropdownIconColor="#000"
                         style={{ color: '#000' }}
                         selectedValue={food}
                         onValueChange={v => setFood(v)}
                    >
                         {Array.from({ length: 20 }).map((_, i) => {
                              const g = (i + 1) * 50;
                              return (
                                   <Picker.Item
                                        key={g}
                                        label={`${g} g`}
                                        value={`${g}`}
                                        style={{ color: '#000' }}
                                   />
                              );
                         })}
                    </Picker>
               </View>

               <TouchableOpacity style={styles.saveBtn} onPress={save}>
                    <Text style={styles.saveText}>Salvar Pet</Text>
               </TouchableOpacity>
          </ScrollView>
     );
}

const styles = StyleSheet.create({
     container: {
          flex: 1,
          backgroundColor: '#eaf6ed',
          padding: 16,
          marginTop: 12,
     },

     title: {
          fontSize: 20,
          fontWeight: '800',
          color: '#133d20',
          marginBottom: 8,
     },

     label: {
          color: '#4b7b59',
          marginTop: 12,
          marginBottom: 6,
          fontWeight: '700',
     },

     photoBtn: {
          backgroundColor: '#fff',
          padding: 10,
          borderRadius: 10,
          elevation: 2,
     },

     photoText: {
          color: '#133d20',
          fontWeight: '700',
     },

     input: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
          color: '#000',
     },

     pickerWrap: {
          backgroundColor: '#fff',
          borderRadius: 10,
          overflow: 'hidden',
     },

     dateBtn: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
     },

     saveBtn: {
          marginTop: 18,
          backgroundColor: '#3aa05a',
          padding: 14,
          borderRadius: 10,
          alignItems: 'center',
     },

     saveText: {
          color: '#fff',
          fontWeight: '800',
     },
});
