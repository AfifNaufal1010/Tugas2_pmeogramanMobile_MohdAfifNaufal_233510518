import React from 'react';
import {
  View, Text, SectionList, StyleSheet, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { jadwalPerHari } from '../data/data';
import { colors, gradients } from '../data/theme';

// ─── Warna aksen per hari ─────────────────────────────────────────────────────
const WARNA_HARI = {
  Senin:  { bg: ['#1A3D28', '#2D5A3D'], dot: colors.success },
  Selasa: { bg: ['#1A3A5C', '#254D73'], dot: colors.accentLight },
  Rabu:   { bg: ['#3D1A28', '#5A2D3D'], dot: colors.warning },
  Kamis:  { bg: ['#3D3A1A', '#5A572D'], dot: colors.warning },
  Jumat:  { bg: ['#2D1A3D', '#4A2D5A'], dot: colors.info },
};

// ─── Section Header (header hari) — BEDA GAYA dari item biasa ────────────────
function HeaderHari({ section }) {
  const warna = WARNA_HARI[section.hari] || WARNA_HARI['Senin'];
  const jumlahMK = section.data.filter(d => d.kode !== '-').length;

  return (
    <LinearGradient
      colors={warna.bg}
      style={styles.sectionHeader}
      start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
    >
      {/* Dot warna hari */}
      <View style={[styles.sectionDot, { backgroundColor: warna.dot }]} />

      {/* Nama hari */}
      <Text style={styles.sectionHari}>{section.hari}</Text>

      {/* Badge jumlah MK */}
      <View style={styles.sectionBadge}>
        <Text style={styles.sectionBadgeText}>
          {jumlahMK > 0 ? `${jumlahMK} MK` : 'Kosong'}
        </Text>
      </View>
    </LinearGradient>
  );
}

// ─── Item jadwal satu mata kuliah ─────────────────────────────────────────────
function ItemJadwal({ item }) {
  const isKosong = item.kode === '-';

  if (isKosong) {
    return (
      <View style={styles.itemKosong}>
        <Text style={styles.itemKosongIcon}>{item.icon}</Text>
        <Text style={styles.itemKosongText}>{item.nama}</Text>
      </View>
    );
  }

  return (
    <LinearGradient colors={gradients.card} style={styles.item}>
      {/* Ikon MK */}
      <View style={styles.iconBox}>
        <Text style={{ fontSize: 22 }}>{item.icon}</Text>
      </View>

      {/* Konten */}
      <View style={{ flex: 1 }}>
        {/* Nama MK */}
        <Text style={styles.itemNama} numberOfLines={2}>{item.nama}</Text>

        {/* Kode & Kelas */}
        <View style={styles.badgeRow}>
          <View style={styles.kodeBadge}>
            <Text style={styles.kodeText}>{item.kode}</Text>
          </View>
          <View style={styles.kelasBadge}>
            <Text style={styles.kelasText}>Kelas {item.kelas}</Text>
          </View>
        </View>

        {/* Jam & Ruangan */}
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>🕐</Text>
          <Text style={styles.infoText}>{item.jam}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>📍</Text>
          <Text style={styles.infoText} numberOfLines={1}>{item.ruangan}</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

// ─── List Header ──────────────────────────────────────────────────────────────
function HeaderList() {
  return (
    <LinearGradient colors={gradients.header} style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>📅 Jadwal per Hari</Text>
      <Text style={styles.listHeaderSub}>
        Jadwal kuliah dikelompokkan berdasarkan hari
      </Text>
      <Text style={styles.listHeaderNote}>
        Dirender menggunakan{' '}
        <Text style={styles.highlight}>SectionList</Text>
      </Text>
    </LinearGradient>
  );
}

// ─── Screen Utama ─────────────────────────────────────────────────────────────
export default function JadwalScreen() {
  return (
    <LinearGradient colors={gradients.main} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bgDark} />

      {/*
       * SectionList — SESUAI REQUIREMENT C:
       * - sections : data dikelompokkan per hari
       * - keyExtractor : key unik per item
       * - renderSectionHeader : header hari dengan gaya BERBEDA dari item
       * - renderItem : item mata kuliah biasa
       */}
      <SectionList
        sections={jadwalPerHari}

        keyExtractor={(item) => item.id}

        renderSectionHeader={({ section }) => (
          <HeaderHari section={section} />
        )}

        renderItem={({ item }) => (
          <ItemJadwal item={item} />
        )}

        ListHeaderComponent={HeaderList}

        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={true}
        SectionSeparatorComponent={() => <View style={{ height: 6 }} />}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  // List Header
  listHeader: {
    paddingTop: 52, paddingBottom: 20, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    marginBottom: 8,
  },
  listHeaderTitle: { fontSize: 20, fontWeight: '800', color: colors.white },
  listHeaderSub: { fontSize: 12, color: colors.textSecondary, marginTop: 4, marginBottom: 8 },
  listHeaderNote: { fontSize: 11, color: colors.textMuted },
  highlight: { color: colors.primaryPale, fontWeight: '800' },

  listContent: { paddingHorizontal: 14, paddingBottom: 90 },

  // ── Section Header (BEDA GAYA dari item) ────────────────────────────────────
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
    marginBottom: 8, marginTop: 8,
    borderRadius: 12,
    borderWidth: 1, borderColor: colors.border,
  },
  sectionDot: {
    width: 10, height: 10, borderRadius: 5, marginRight: 10,
  },
  sectionHari: {
    fontSize: 16, fontWeight: '800', color: colors.white,
    flex: 1, letterSpacing: 0.5,
  },
  sectionBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4,
  },
  sectionBadgeText: { fontSize: 11, color: colors.white, fontWeight: '700' },

  // ── Item jadwal biasa ────────────────────────────────────────────────────────
  item: {
    flexDirection: 'row', borderRadius: 14, padding: 14,
    marginBottom: 8, borderWidth: 1, borderColor: colors.border,
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 46, height: 46, borderRadius: 12,
    backgroundColor: colors.primaryDeep + '80',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
    borderWidth: 1, borderColor: colors.border,
  },
  itemNama: { fontSize: 14, fontWeight: '700', color: colors.white, marginBottom: 6, lineHeight: 19 },
  badgeRow: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  kodeBadge: {
    backgroundColor: colors.primary + '30', borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3,
    borderWidth: 1, borderColor: colors.primary + '50',
  },
  kodeText: { fontSize: 10, color: colors.primaryPale, fontWeight: '700' },
  kelasBadge: {
    backgroundColor: colors.secondary + '50', borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3,
    borderWidth: 1, borderColor: colors.border,
  },
  kelasText: { fontSize: 10, color: colors.accentLight, fontWeight: '600' },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 3 },
  infoIcon: { fontSize: 11, marginRight: 5, marginTop: 1 },
  infoText: { fontSize: 12, color: colors.textSecondary, flex: 1 },

  // ── Item kosong (Kamis) ──────────────────────────────────────────────────────
  itemKosong: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surface + '80',
    borderRadius: 14, padding: 14, marginBottom: 8,
    borderWidth: 1, borderColor: colors.divider,
    borderStyle: 'dashed',
  },
  itemKosongIcon: { fontSize: 22, marginRight: 12 },
  itemKosongText: { fontSize: 13, color: colors.textMuted, fontStyle: 'italic' },
});
