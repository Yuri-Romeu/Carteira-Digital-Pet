// screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';
import { loadPets } from '../utils/storage';
import { loadTutor } from '../utils/storage';
import PetCard from '../components/PetCard';

export default function HomeScreen({ navigation }) {
     const [pets, setPets] = useState([]);
     const [marked, setMarked] = useState({});
     const [tutorPet, setTutorPet] = useState(null);

     useEffect(() => {
          const unsub = navigation.addListener('focus', loadAll);
          loadAll();
          return unsub;
     }, [navigation]);

     const loadAll = async () => {
          const list = await loadPets();
          setPets(list);
          const map = {};
          list.forEach(p => {
               (p.reminders || []).forEach(r => {
                    if (r.dateISO) {
                         const key = new Date(r.dateISO).toISOString().split('T')[0];
                         map[key] = { marked: true, dotColor: '#3aa05a' };
                    }
               });
          });
          setMarked(map);

          const t = await loadTutor();
          setTutorPet(t);
     };

     const tutor = loadTutor();

     return (
          <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 36 }}>
               <View style={styles.header}>
                    <View>
                         <Text style={styles.greeting}>Olá, {tutorPet?.name || 'Tutor'}</Text>
                         <Text style={styles.title}>Carteira Digital para Pets</Text>
                    </View>

                    <TouchableOpacity
                         style={styles.addBtn}
                         onPress={() => navigation.navigate('Add')}
                    >
                         <Ionicons name="add" size={22} color="#fff" />
                    </TouchableOpacity>
               </View>

               <Calendar markedDates={marked} style={{ borderRadius: 12, overflow: 'hidden' }} />

               <Text style={styles.section}>Seus pets</Text>
               <View style={{ marginTop: 8 }}>
                    {pets.length === 0 ? (
                         <View style={styles.empty}>
                              <Text style={{ color: '#6b6b6b' }}>Nenhum pet cadastrado.</Text>
                         </View>
                    ) : (
                         pets.map(p => <PetCard key={p.id} pet={p} navigation={navigation} />)
                    )}
               </View>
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

     header: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
     },

     greeting: {
          color: '#4b7b59',
          marginBottom: 6,
     },

     title: {
          color: '#133d20',
          fontSize: 20,
          fontWeight: '800',
          marginBottom: 16,
     },

     addBtn: {
          backgroundColor: '#3aa05a',
          padding: 10,
          borderRadius: 10,
     },

     section: {
          color: '#133d20',
          fontWeight: '800',
          fontSize: 16,
          marginTop: 12,
          marginBottom: 8,
     },

     empty: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
          alignItems: 'center',
     },
});
