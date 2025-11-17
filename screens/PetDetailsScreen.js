// screens/PetDetailsScreen.js
import React, { useEffect, useState } from 'react';
import {
     View,
     Text,
     ScrollView,
     TouchableOpacity,
     StyleSheet,
     TextInput,
     FlatList,
     Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import DateTimePicker from '@react-native-community/datetimepicker';
import { loadPets, updatePet } from '../utils/storage';
import calculateAge from '../utils/calculateAge';

export default function PetDetailsScreen({ route, navigation }) {
     const petId = route.params?.petId;
     const [pet, setPet] = useState(null);
     const [vname, setVname] = useState('');
     const [mname, setMname] = useState('');
     const [mdose, setMdose] = useState('');
     const [remTitle, setRemTitle] = useState('');
     const [remDate, setRemDate] = useState(null);
     const [showRemPicker, setShowRemPicker] = useState(false);

     useEffect(() => {
          const unsub = navigation.addListener('focus', load);
          load();
          return unsub;
     }, [navigation]);

     const load = async () => {
          const list = await loadPets();
          const found = list.find(p => p.id === petId);
          setPet(found || null);
     };

     const savePet = async updated => {
          await updatePet(updated);
          setPet(updated);
     };

     const addVaccine = () => {
          if (!vname.trim()) return Alert.alert('Informe vacina');
          const newV = {
               id: `${Date.now()}`,
               name: vname.trim(),
               dateISO: new Date().toISOString(),
          };
          const updated = { ...pet, vaccines: [...(pet.vaccines || []), newV] };
          savePet(updated);
          setVname('');
     };

     const addMed = () => {
          if (!mname.trim() || !mdose.trim()) return Alert.alert('Informe remédio e dosagem');
          const newM = { id: `${Date.now()}`, name: mname.trim(), dose: mdose.trim() };
          const updated = { ...pet, meds: [...(pet.meds || []), newM] };
          savePet(updated);
          setMname('');
          setMdose('');
     };

     const onChangeRem = (event, selectedDate) => {
          setShowRemPicker(false);

          if (selectedDate) {
               setRemDate(selectedDate);
               return;
          }
          if (event?.type === 'dismissed') {
               return;
          }
          setRemDate(selectedDate || remDate || new Date());
     };

     const addReminder = () => {
          if (!remTitle.trim() || !remDate) return Alert.alert('Preencha título e data/hora');
          const newR = {
               id: `${Date.now()}`,
               title: remTitle.trim(),
               dateISO: remDate.toISOString(),
               display: remDate.toLocaleString(),
          };
          const updated = { ...pet, reminders: [...(pet.reminders || []), newR] };
          savePet(updated);
          setRemTitle('');
          setRemDate(null);
     };

     const remove = (type, id) => {
          const updated = { ...pet, [type]: (pet[type] || []).filter(i => i.id !== id) };
          savePet(updated);
     };

     if (!pet)
          return (
               <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text>Carregando...</Text>
               </View>
          );

     return (
          <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 36 }}>
               <View style={styles.header}>
                    <Text style={styles.name}>{pet.name}</Text>
                    <Text style={styles.sub}>
                         {pet.species} • {pet.birthDate ? calculateAge(pet.birthDate) : '—'}
                    </Text>

                    <Text style={styles.sub}>
                         Peso: {pet.weight ?? '—'} kg • {pet.foodGrams ?? '—'} g/dia
                    </Text>
               </View>

               <Text style={styles.section}>Vacinas</Text>

               <FlatList
                    nestedScrollEnabled
                    data={pet.vaccines || []}
                    keyExtractor={i => i.id}
                    renderItem={({ item }) => (
                         <View style={styles.row}>
                              <Text>{item.name}</Text>

                              <TouchableOpacity onPress={() => remove('vaccines', item.id)}>
                                   <Ionicons name="trash-outline" size={18} color="#c62828" />
                              </TouchableOpacity>
                         </View>
                    )}
                    ListEmptyComponent={<Text style={styles.empty}>Nenhuma vacina</Text>}
               />

               <View style={styles.row}>
                    <TextInput
                         placeholder="Nome da vacina"
                         placeholderTextColor="#666"
                         style={styles.input}
                         value={vname}
                         onChangeText={setVname}
                    />

                    <TouchableOpacity style={styles.smallBtn} onPress={addVaccine}>
                         <Text style={{ color: '#fff' }}>Adicionar</Text>
                    </TouchableOpacity>
               </View>

               <Text style={styles.section}>Remédios</Text>

               <FlatList
                    nestedScrollEnabled
                    data={pet.meds || []}
                    keyExtractor={i => i.id}
                    renderItem={({ item }) => (
                         <View style={styles.row}>
                              <Text>
                                   {item.name} • {item.dose}
                              </Text>

                              <TouchableOpacity onPress={() => remove('meds', item.id)}>
                                   <Ionicons name="trash-outline" size={18} color="#c62828" />
                              </TouchableOpacity>
                         </View>
                    )}
                    ListEmptyComponent={<Text style={styles.empty}>Nenhum remédio</Text>}
               />

               <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TextInput
                         placeholder="Remédio"
                         placeholderTextColor="#666"
                         style={[styles.input, { flex: 1 }]}
                         value={mname}
                         onChangeText={setMname}
                    />

                    <TextInput
                         placeholder="Dose"
                         placeholderTextColor="#666"
                         style={[styles.input, { width: 100 }]}
                         value={mdose}
                         onChangeText={setMdose}
                    />

                    <TouchableOpacity style={styles.smallBtn} onPress={addMed}>
                         <Text style={{ color: '#fff' }}>Adicionar</Text>
                    </TouchableOpacity>
               </View>

               <Text style={styles.section}>Lembretes</Text>

               <FlatList
                    nestedScrollEnabled
                    data={pet.reminders || []}
                    keyExtractor={i => i.id}
                    renderItem={({ item }) => (
                         <View style={styles.row}>
                              <Text>
                                   {item.title} • {item.display}
                              </Text>

                              <TouchableOpacity onPress={() => remove('reminders', item.id)}>
                                   <Ionicons name="trash-outline" size={18} color="#c62828" />
                              </TouchableOpacity>
                         </View>
                    )}
                    ListEmptyComponent={<Text style={styles.empty}>Nenhum lembrete</Text>}
               />

               <TextInput
                    placeholder="Título lembrete"
                    placeholderTextColor="#666"
                    style={styles.input}
                    value={remTitle}
                    onChangeText={setRemTitle}
               />

               <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}>
                    <TouchableOpacity style={styles.dateBtn} onPress={() => setShowRemPicker(true)}>
                         <Ionicons name="alarm-outline" size={18} color="#133d20" />

                         <Text style={{ marginLeft: 8 }}>
                              {remDate ? remDate.toLocaleString() : 'Selecionar data/hora'}
                         </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                         style={[styles.smallBtn, { marginLeft: 8 }]}
                         onPress={addReminder}
                    >
                         <Text style={{ color: '#fff' }}>Salvar</Text>
                    </TouchableOpacity>
               </View>
               {showRemPicker && (
                    <DateTimePicker
                         value={remDate || new Date()}
                         mode="date"
                         display="default"
                         onChange={onChangeRem}
                         minimumDate={new Date()}
                    />
               )}

               <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() => navigation.navigate('EditPet', { petId })}
               >
                    <Ionicons name="create-outline" size={16} color="#fff" />
                    <Text style={{ color: '#fff', marginLeft: 8 }}>Editar pet</Text>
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

     header: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
          marginBottom: 12,
     },

     name: {
          fontWeight: '800',
          color: '#133d20',
          fontSize: 20,
     },

     sub: {
          color: '#6b6b6b',
          marginTop: 4,
     },

     section: {
          color: '#133d20',
          fontWeight: '800',
          marginTop: 12,
          marginBottom: 8,
     },

     row: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#fff',
          padding: 10,
          borderRadius: 8,
          marginTop: 6,
     },

     empty: {
          color: '#6b6b6b',
     },

     input: {
          backgroundColor: '#fff',
          padding: 10,
          borderRadius: 8,
          marginTop: 8,
          flex: 1,
     },

     smallBtn: {
          backgroundColor: '#3aa05a',
          padding: 10,
          borderRadius: 8,
          marginLeft: 8,
     },

     dateBtn: {
          backgroundColor: '#fff',
          padding: 10,
          borderRadius: 8,
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
     },
     editBtn: {
          marginTop: 14,
          backgroundColor: '#3aa05a',
          padding: 12,
          borderRadius: 10,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
     },
});
