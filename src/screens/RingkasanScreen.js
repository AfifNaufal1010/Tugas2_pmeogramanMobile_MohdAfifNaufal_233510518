import React from 'react';
import {
  View, Text, ScrollView, StyleSheet, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { mataKuliah, mahasiswa } from '../data/data';
import { colors, gradients } from '../data/theme';

// ─── Komponen kartu satu mata kuliah ─────────────────────────────────────────
function KartuMataKuliah({ item, index }) {
  return (
    <LinearGradient
      colors={gradients.card}
      style={styles.kartu}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Nomor urut */}
      <View style={styles.nomorBox}>
        <Text style={styles.nomorText}>{index + 1}</Text>
      </View>

      {/* Konten */}
      <View style={{ flex: 1 }}>
        {/* Nama & ikon */}
        <View style={styles.namaRow}>
          <Text style={styles.icon}>{item.icon}</Text>
          <Text style={styles.namaMK} numberOfLines={2}>{item.nama}</Text>
        </View>

        {/* Info baris */}
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Kode MK</Text>
            <Text style={styles.infoValue}>{item.kode}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>SKS</Text>
            <Text style={styles.infoValue}>{item.sks} SKS</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Kelas</Text>
            <Text style={styles.infoValue}>{item.kelas}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Status</Text>
            <Text style={[styles.infoValue, { color: colors.success }]}>{item.status}</Text>
          </View>
        </View>

        {/* Dosen */}
        <View style={styles.dosenRow}>
          <Text style={styles.dosenIcon}>👨‍🏫</Text>
          <Text style={styles.dosenText} numberOfLines={2}>{item.dosen}</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

// ─── Screen Utama ─────────────────────────────────────────────────────────────
export default function RingkasanScreen() {
  const totalSks = mataKuliah.reduce((sum, m) => sum + m.sks, 0);

  return (
    <LinearGradient colors={gradients.main} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bgDark} />

      {/* Header */}
      <LinearGradient colors={gradients.header} style={styles.header}>
        <Text style={styles.headerTitle}>📋 Ringkasan Mata Kuliah</Text>
        <Text style={styles.headerSub}>Semester 6 — Teknik Informatika UIR</Text>

        {/* Info mahasiswa */}
        <View style={styles.mahasiswaBox}>
          <View style={styles.avatarBox}>
            <Text style={styles.avatarText}>AN</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.mahasiswaNama}>{mahasiswa.nama}</Text>
            <Text style={styles.mahasiswaNpm}>NPM: {mahasiswa.npm}</Text>
          </View>
        </View>

        {/* Statistik */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{mataKuliah.length}</Text>
            <Text style={styles.statLbl}>Mata Kuliah</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{totalSks}</Text>
            <Text style={styles.statLbl}>Total SKS</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{mahasiswa.semester}</Text>
            <Text style={styles.statLbl}>Semester</Text>
          </View>
        </View>
      </LinearGradient>

      {/* List menggunakan .map() — SESUAI REQUIREMENT A */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      >
        <Text style={styles.sectionLabel}>
          Dirender menggunakan <Text style={styles.highlight}>.map()</Text>
        </Text>

        {mataKuliah.map((item, index) => (
          // key UNIK menggunakan item.id — SESUAI REQUIREMENT A
          <KartuMataKuliah key={item.id} item={item} index={index} />
        ))}

        <View style={{ height: 80 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 52,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.white },
  headerSub: { fontSize: 12, color: colors.textSecondary, marginTop: 4, marginBottom: 14 },
  mahasiswaBox: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  avatarBox: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: colors.primaryDeep,
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
    borderWidth: 1.5, borderColor: colors.primaryPale + '50',
  },
  avatarText: { fontSize: 16, fontWeight: '800', color: colors.white },
  mahasiswaNama: { fontSize: 14, fontWeight: '700', color: colors.white },
  mahasiswaNpm: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.primaryDeep + '60',
    borderRadius: 12, padding: 12, alignItems: 'center',
  },
  statBox: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '800', color: colors.white },
  statLbl: { fontSize: 10, color: colors.textSecondary, marginTop: 2 },
  statDivider: { width: 1, height: 24, backgroundColor: colors.border },
  listContainer: { padding: 16 },
  sectionLabel: {
    fontSize: 12, color: colors.textMuted,
    marginBottom: 12, textAlign: 'center',
  },
  highlight: { color: colors.primaryPale, fontWeight: '700' },
  kartu: {
    borderRadius: 16, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: colors.border,
    flexDirection: 'row',
  },
  nomorBox: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: colors.primary + '50',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12, marginTop: 2,
    borderWidth: 1, borderColor: colors.primary,
  },
  nomorText: { fontSize: 14, fontWeight: '800', color: colors.white },
  namaRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  icon: { fontSize: 20, marginRight: 8, marginTop: 1 },
  namaMK: { fontSize: 15, fontWeight: '800', color: colors.white, flex: 1, lineHeight: 20 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  infoItem: {
    backgroundColor: colors.surface,
    borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5,
    borderWidth: 1, borderColor: colors.border,
  },
  infoLabel: { fontSize: 9, color: colors.textMuted, fontWeight: '600' },
  infoValue: { fontSize: 12, color: colors.white, fontWeight: '700', marginTop: 1 },
  dosenRow: { flexDirection: 'row', alignItems: 'flex-start' },
  dosenIcon: { fontSize: 13, marginRight: 6, marginTop: 1 },
  dosenText: { fontSize: 12, color: colors.textSecondary, flex: 1, lineHeight: 17 },
});
