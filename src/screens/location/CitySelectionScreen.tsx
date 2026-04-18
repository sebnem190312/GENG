import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { GradientHeader } from '../../components/common/GradientHeader';
import { TextInput } from '../../components/common/TextInput';
import { TURKISH_CITIES } from '../../constants/turkishCities';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const CitySelectionScreen: React.FC<Props> = ({ navigation }) => {
  const [search, setSearch] = useState('');

  const filtered = TURKISH_CITIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <GradientHeader title="İl Seçimi" subtitle="Yaşadığın ili seç" />

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="İl ara..."
          value={search}
          onChangeText={setSearch}
          containerStyle={styles.searchInput}
          leftIcon={<Text style={styles.searchIcon}>🔍</Text>}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cityItem}
            onPress={() => navigation.navigate('DistrictSelection', { city: item })}
            activeOpacity={0.7}
          >
            <View style={styles.plateBadge}>
              <Text style={styles.plateText}>{item.plate}</Text>
            </View>
            <View style={styles.cityInfo}>
              <Text style={styles.cityName}>{item.name}</Text>
              <Text style={styles.districtCount}>{item.districts.length} ilçe</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    paddingHorizontal: Theme.spacing.md,
    paddingTop: Theme.spacing.md,
  },
  searchInput: {
    marginBottom: 0,
  },
  list: {
    padding: Theme.spacing.md,
    paddingTop: Theme.spacing.sm,
  },
  cityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    gap: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  plateBadge: {
    width: 40,
    height: 40,
    borderRadius: Theme.borderRadius.sm,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plateText: {
    color: Colors.white,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.bold,
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  districtCount: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.sm,
    marginTop: 2,
  },
  arrow: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xl,
  },
  separator: {
    height: Theme.spacing.xs,
  },
});
