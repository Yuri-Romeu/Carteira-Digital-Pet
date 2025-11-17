import React, { useEffect, useState } from 'react';
import {
     View,
     Text,
     ScrollView,
     TextInput,
     TouchableOpacity,
     StyleSheet,
     Alert,
     Image,
     Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import { loadPets, savePets, removePet } from '../utils/storage';
import calculateAge from '../utils/calculateAge';

export default function EditPetScreen({ route, navigation }) {
     const petId = route.params?.petId;
     const [pet, setPet] = useState(null);
     const [name, setName] = useState('');
     const [birthDate, setBirthDate] = useState(null);
     const [showDate, setShowDate] = useState(false);
     const [species, setSpecies] = useState('Cachorro');
     const [weight, setWeight] = useState('5');
     const [food, setFood] = useState('200');
     const [image, setImage] = useState(null);

     useEffect(() => {
          load();
     }, []);

     const load = async () => {
          const list = await loadPets();
          const found = list.find(p => p.id === petId);
          if (!found) return;
          setPet(found);
          setName(found.name);
          setSpecies(found.species || 'Cachorro');
          setBirthDate(found.birthDate ? new Date(found.birthDate) : null);
          setWeight(String(found.weight || '5'));
          setFood(String(found.foodGrams || '200'));
          setImage(found.image);
     };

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
                         allowsEditing: true,
                         quality: 0.6,
                    });
               } else {
                    result = await ImagePicker.launchImageLibraryAsync({
                         allowsEditing: true,
                         quality: 0.6,
                    });
               }
               if (!result.canceled && result.assets?.length > 0) {
                    setImage(result.assets[0].uri);
               }
          } catch (e) {
               console.log(e);
          }
     };

     const save = async () => {
          if (!name.trim()) return Alert.alert('Nome obrigatório');
          const list = await loadPets();
          const updated = list.map(p =>
               p.id === petId
                    ? {
                           ...p,
                           name: name.trim(),
                           species,
                           birthDate: birthDate ? birthDate.toISOString() : null,
                           weight: Number(weight),
                           foodGrams: Number(food),
                           image: image || p.image,
                      }
                    : p,
          );
          await savePets(updated);
          navigation.navigate('PetDetails', { petId });
     };

     if (!pet)
          return (
               <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text>Carregando...</Text>
               </View>
          );

     const deletePet = () => {
          Alert.alert('Excluir Pet', 'Tem certeza que deseja excluir este pet?', [
               { text: 'Cancelar', style: 'cancel' },
               {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: async () => {
                         await removePet(petId);
                         navigation.navigate('Main');
                    },
               },
          ]);
     };

     return (
          <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
               <Text style={styles.title}>Editar {pet.name}</Text>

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
               <TextInput style={styles.input} value={name} onChangeText={setName} />

               <Text style={styles.label}>Espécie</Text>
               <View style={styles.pickerWrap}>
                    <Picker selectedValue={species} onValueChange={v => setSpecies(v)}>
                         <Picker.Item label="Cachorro" value="Cachorro" />
                         <Picker.Item label="Gato" value="Gato" />
                         <Picker.Item label="Outro" value="Outro" />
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
                         onChange={(e, d) => {
                              setShowDate(false);
                              if (e.type !== 'dismissed') setBirthDate(d);
                         }}
                         maximumDate={new Date()}
                    />
               )}
               <Text style={{ color: '#6b6b6b', marginTop: 6 }}>
                    Idade: {birthDate ? calculateAge(birthDate.toISOString()) : '—'}
               </Text>

               <TouchableOpacity style={styles.saveBtn} onPress={save}>
                    <Text style={styles.saveText}>Salvar</Text>
               </TouchableOpacity>

               <TouchableOpacity style={styles.deleteBtn} onPress={deletePet}>
                    <Text style={styles.deleteText}>Excluir Pet</Text>
               </TouchableOpacity>
          </ScrollView>
     );
}

const styles = StyleSheet.create({
     container: {
          flex: 1,
          backgroundColor: '#eaf6ed',
          padding: 16,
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
     },

     photoText: {
          color: '#133d20',
          fontWeight: '700',
     },

     input: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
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

     deleteBtn: {
          backgroundColor: '#ff4d4d',
          paddingVertical: 14,
          borderRadius: 10,
          marginTop: 12,
     },
     deleteText: {
          color: '#fff',
          textAlign: 'center',
          fontWeight: 'bold',
          fontSize: 16,
     },
});
