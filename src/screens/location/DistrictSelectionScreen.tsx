import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { GradientHeader } from '../../components/common/GradientHeader';
import { TextInput } from '../../components/common/TextInput';
import { CityData } from '../../constants/turkishCities';

type Props = {
  navigation: NativeStackNavigationProp<any>;
  route: RouteProp<{ DistrictSelection: { city: CityData } }, 'DistrictSelection'>;
};

export const DistrictSelectionScreen: React.FC<Props> = ({ navigation, route }) => {
  const { city } = route.params;
  const [search, setSearch] = useState('');

  const filtered = city.districts.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <GradientHeader
        title="İlçe Seçimi"
        subtitle={city.name}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="İlçe ara..."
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
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.districtItem}
            onPress={() =>
              navigation.navigate('ConfirmLocation', {
                district: { ...item, cityId: city.id, cityName: city.name },
              })
            }
            activeOpacity={0.7}
          >
            <Text style={styles.districtIcon}>🏘</Text>
            <Text style={styles.districtName}>{item.name}</Text>
          </TouchableOpacity>
        )}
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
  searchIcon: {
    fontSize: 16,
  },
  list: {
    padding: Theme.spacing.md,
    paddingTop: Theme.spacing.sm,
    gap: Theme.spacing.xs,
  },
  districtItem: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    margin: Theme.spacing.xs / 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 80,
    justifyContent: 'center',
  },
  districtIcon: {
    fontSize: 24,
    marginBottom: Theme.spacing.xs,
  },
  districtName: {
    color: Colors.text,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.medium,
    textAlign: 'center',
  },
});
