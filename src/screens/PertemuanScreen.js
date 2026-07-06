import React from 'react';
import {
  View, Text, FlatList, StyleSheet, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { daftarPertemuan } from '../data/data';
import { colors, gradients } from '../data/theme';

// ─── Item satu pertemuan ──────────────────────────────────────────────────────
function ItemPertemuan({ item }) {
  return (
    <LinearGradient colors={gradients.card} style={styles.item}>
      {/* Badge pertemuan ke- */}
      <View style={styles.badgeBox}>
        <Text style={styles.badgeNum}>{item.pertemuan}</Text>
        <Text style={styles.badgeLbl}>Prtm</Text>
      </View>

      {/* Konten */}
      <View style={{ flex: 1 }}>
        <Text style={styles.matkulNama} numberOfLines={1}>{item.matkul}</Text>
        <Text style={styles.topik}>{item.topik}</Text>
        <View style={styles.tanggalRow}>
          <Text style={styles.tanggalIcon}>📅</Text>
          <Text style={styles.tanggal}>{item.tanggal}</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

// ─── ListHeaderComponent — judul halaman di atas daftar ──────────────────────
function HeaderList() {
  return (
    <LinearGradient colors={gradients.header} style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>📖 Daftar Pertemuan</Text>
      <Text style={styles.listHeaderSub}>
        Seluruh pertemuan dari semua mata kuliah
      </Text>
      <View style={styles.listHeaderBadge}>
        <Text style={styles.listHeaderBadgeText}>
          {daftarPertemuan.length} Pertemuan Tersedia
        </Text>
      </View>
      <Text style={styles.listHeaderNote}>
        Dirender menggunakan{' '}
        <Text style={styles.highlight}>FlatList</Text>
      </Text>
    </LinearGradient>
  );
}

// ─── ListEmptyComponent — muncul jika data kosong ────────────────────────────
function EmptyList() {
  return (
    <View style={styles.emptyBox}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyTitle}>Tidak Ada Data Pertemuan</Text>
      <Text style={styles.emptyDesc}>
        Data pertemuan belum tersedia untuk semester ini.
      </Text>
    </View>
  );
}

// ─── ItemSeparatorComponent — garis pemisah antar item ───────────────────────
function Separator() {
  return <View style={styles.separator} />;
}

// ─── Screen Utama ─────────────────────────────────────────────────────────────
export default function PertemuanScreen() {
  return (
    <LinearGradient colors={gradients.main} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bgDark} />

      {/*
       * FlatList dengan 4 props WAJIB — SESUAI REQUIREMENT B:
       * 1. keyExtractor         → key unik per item
       * 2. ItemSeparatorComponent → pemisah visual antar item
       * 3. ListHeaderComponent  → judul halaman di atas daftar
       * 4. ListEmptyComponent   → tampilan saat data kosong
       */}
      <FlatList
        data={daftarPertemuan}

        // 1. keyExtractor — key unik menggunakan item.id
        keyExtractor={(item) => item.id}

        // 2. ItemSeparatorComponent — pemisah visual antar item
        ItemSeparatorComponent={Separator}

        // 3. ListHeaderComponent — judul di atas daftar
        ListHeaderComponent={HeaderList}

        // 4. ListEmptyComponent — tampilan jika data kosong
        ListEmptyComponent={EmptyList}

        renderItem={({ item }) => <ItemPertemuan item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  // List Header
  listHeader: {
    paddingTop: 52,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 12,
  },
  listHeaderTitle: { fontSize: 20, fontWeight: '800', color: colors.white },
  listHeaderSub: { fontSize: 12, color: colors.textSecondary, marginTop: 4, marginBottom: 10 },
  listHeaderBadge: {
    backgroundColor: colors.primaryDeep + '80',
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 6,
    borderWidth: 1, borderColor: colors.border,
    alignSelf: 'flex-start', marginBottom: 8,
  },
  listHeaderBadgeText: { color: colors.primaryPale, fontWeight: '700', fontSize: 12 },
  listHeaderNote: { fontSize: 11, color: colors.textMuted },
  highlight: { color: colors.primaryPale, fontWeight: '800' },

  // List content
  listContent: { paddingHorizontal: 14, paddingBottom: 90 },

  // Item pertemuan
  item: {
    flexDirection: 'row',
    borderRadius: 14, padding: 14,
    borderWidth: 1, borderColor: colors.border,
    alignItems: 'center',
  },
  badgeBox: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: colors.primary + '40',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12, borderWidth: 1, borderColor: colors.primary,
  },
  badgeNum: { fontSize: 16, fontWeight: '800', color: colors.white },
  badgeLbl: { fontSize: 8, color: colors.textMuted },
  matkulNama: { fontSize: 13, fontWeight: '700', color: colors.white, marginBottom: 3 },
  topik: { fontSize: 12, color: colors.textSecondary, marginBottom: 6, lineHeight: 17 },
  tanggalRow: { flexDirection: 'row', alignItems: 'center' },
  tanggalIcon: { fontSize: 11, marginRight: 4 },
  tanggal: { fontSize: 11, color: colors.textMuted },

  // Separator
  separator: {
    height: 8,
    backgroundColor: 'transparent',
  },

  // Empty
  emptyBox: {
    alignItems: 'center', paddingTop: 80, paddingHorizontal: 32,
  },
  emptyIcon: { fontSize: 48, marginBottom: 14 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.white, marginBottom: 8 },
  emptyDesc: { fontSize: 13, color: colors.textMuted, textAlign: 'center', lineHeight: 20 },
});
