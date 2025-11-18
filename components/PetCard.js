// components/PetCard.js
import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function PetCard({ pet, navigation }) {
     return (
          <TouchableOpacity
               style={styles.card}
               onPress={() =>
                    navigation.navigate('PetDetails', { petId: pet.id, petName: pet.name })
               }
          >
               <Image
                    source={typeof pet.image === 'string' ? { uri: pet.image } : pet.image}
                    style={styles.image}
               />
               <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{pet.name}</Text>
                    <Text style={styles.info}>
                         {pet.species} •{' '}
                         {pet.birthDate ? new Date(pet.birthDate).toLocaleDateString() : '—'}
                    </Text>
               </View>
               <Text style={styles.right}>{(pet.reminders || []).length}</Text>
          </TouchableOpacity>
     );
}

const styles = StyleSheet.create({
     card: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 12,
          marginBottom: 10,
          elevation: 2,
     },
     image: { width: 64, height: 64, borderRadius: 12, marginRight: 12 },
     name: { fontWeight: '800', color: '#133d20' },
     info: { color: '#6b6b6b', marginTop: 4 },
     right: { color: '#9e9e9e', fontWeight: '700' },
});
