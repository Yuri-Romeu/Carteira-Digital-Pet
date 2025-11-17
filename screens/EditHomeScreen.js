import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { loadPets, savePets } from '../utils/storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

export default function EditHomeScreen() {
     const [pets, setPets] = useState([]);
     const [selectedPetId, setSelectedPetId] = useState(null);
     const [title, setTitle] = useState('');
     const [date, setDate] = useState(null);
     const [showPicker, setShowPicker] = useState(false);

     useEffect(() => {
          load();
     }, []);

     const load = async () => {
          const list = await loadPets();
          setPets(list);
          if (list[0]) setSelectedPetId(list[0].id);
     };

     const onChange = (e, d) => {
          setShowPicker(false);
          if (e.type === 'dismissed') return;
          setDate(d || date);
     };

     const addReminderToPet = async () => {
          if (!title.trim() || !date || !selectedPetId) {
               Alert.alert('Erro', 'Preencha todos os campos');
               return;
          }
          const list = await loadPets();
          const updated = list.map(p => {
               if (p.id !== selectedPetId) return p;
               const newR = {
                    id: `${Date.now()}`,
                    title: title.trim(),
                    dateISO: date.toISOString(),
                    display: date.toLocaleString(),
               };
               return { ...p, reminders: [...(p.reminders || []), newR] };
          });
          await savePets(updated);
          setTitle('');
          setDate(null);
          load();
          Alert.alert('Sucesso', 'Lembrete adicionado');
     };

     return (
          <View style={styles.container}>
               <Text style={styles.title}>Adicionar lembrete por pet</Text>

               <Text style={styles.label}>Escolha o pet</Text>
               <View style={styles.petsList}>
                    {pets.map(p => (
                         <TouchableOpacity
                              key={p.id}
                              style={[
                                   styles.petChip,
                                   selectedPetId === p.id && { backgroundColor: '#3aa05a' },
                              ]}
                              onPress={() => setSelectedPetId(p.id)}
                         >
                              <Text style={{ color: '#fff', fontWeight: '700' }}>{p.name}</Text>
                         </TouchableOpacity>
                    ))}
               </View>

               <TextInput
                    placeholder="Título"
                    placeholderTextColor="#666"
                    style={styles.input}
                    value={title}
                    onChangeText={setTitle}
               />
               <TouchableOpacity style={styles.dateBtn} onPress={() => setShowPicker(true)}>
                    <Ionicons name="calendar-outline" size={18} color="#133d20" />
                    <Text style={{ marginLeft: 8 }}>
                         {date ? date.toLocaleString() : 'Selecionar data e hora'}
                    </Text>
               </TouchableOpacity>
               {showPicker && (
                    <DateTimePicker
                         value={date || new Date()}
                         mode="date"
                         display="default"
                         onChange={onChange}
                         minimumDate={new Date()}
                    />
               )}
               <TouchableOpacity style={styles.saveBtn} onPress={addReminderToPet}>
                    <Text style={{ color: '#fff', fontWeight: '800' }}>Salvar lembrete</Text>
               </TouchableOpacity>

               <Text style={[styles.sectionTitle, { marginTop: 18 }]}>Pets cadastrados</Text>
               <FlatList
                    data={pets}
                    keyExtractor={i => i.id}
                    renderItem={({ item }) => (
                         <View style={styles.petRow}>
                              <Text style={{ color: '#133d20', fontWeight: '700' }}>
                                   {item.name}
                              </Text>
                              <Text style={{ color: '#6b6b6b' }}>
                                   {(item.reminders || []).length} lembretes
                              </Text>
                         </View>
                    )}
               />
          </View>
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
     },

     label: {
          marginTop: 12,
          color: '#4b7b59',
          fontWeight: '700',
     },

     petsList: {
          flexDirection: 'row',
          flexWrap: 'wrap',
          marginTop: 8,
     },
     petChip: {
          backgroundColor: '#7fcf91',
          padding: 10,
          borderRadius: 10,
          marginRight: 8,
          marginBottom: 8,
     },

     input: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
          marginTop: 10,
     },

     dateBtn: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
          marginTop: 10,
          flexDirection: 'row',
          alignItems: 'center',
     },

     saveBtn: {
          marginTop: 12,
          backgroundColor: '#3aa05a',
          padding: 12,
          borderRadius: 10,
          alignItems: 'center',
     },

     sectionTitle: {
          color: '#133d20',
          fontWeight: '800',
     },

     petRow: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
          marginTop: 8,
          flexDirection: 'row',
          justifyContent: 'space-between',
     },
});
