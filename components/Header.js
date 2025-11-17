// components/Header.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function Header({ title, showBack = true }) {
  const nav = useNavigation();
  return (
    <View style={styles.row}>
      {showBack ? (
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={24} color="#133d20" />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 40 }} />
      )}
      <Text style={styles.title}>{title}</Text>
      <View style={{ width: 40 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", padding: 12, backgroundColor: "#eaf6ed" },
  back: { padding: 6 },
  title: { flex: 1, textAlign: "center", fontWeight: "800", color: "#133d20", fontSize: 16 },
});