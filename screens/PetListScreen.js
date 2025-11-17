// screens/PetListScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { loadPets } from '../utils/storage';
import PetCard from '../components/PetCard';

export default function PetListScreen({ navigation }) {
     const [pets, setPets] = useState([]);

     useEffect(() => {
          const unsub = navigation.addListener('focus', load);
          load();
          return unsub;
     }, [navigation]);

     const load = async () => {
          const list = await loadPets();
          setPets(list);
     };

     return (
          <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 36 }}>
               <Text style={styles.title}>Seus Pets</Text>
               {pets.length === 0 ? (
                    <View style={styles.empty}>
                         <Text style={{ color: '#6b6b6b' }}>Nenhum pet cadastrado.</Text>
                    </View>
               ) : (
                    pets.map(p => <PetCard key={p.id} pet={p} navigation={navigation} />)
               )}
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

     empty: {
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 10,
          alignItems: 'center',
     },
});
