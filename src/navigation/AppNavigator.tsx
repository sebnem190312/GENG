import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '../screens/auth/SplashScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { OTPScreen } from '../screens/auth/OTPScreen';
import { NicknameScreen } from '../screens/auth/NicknameScreen';
import { KVKKScreen } from '../screens/auth/KVKKScreen';
import { LocationPermissionScreen } from '../screens/auth/LocationPermissionScreen';
import { CitySelectionScreen } from '../screens/location/CitySelectionScreen';
import { DistrictSelectionScreen } from '../screens/location/DistrictSelectionScreen';
import { ConfirmLocationScreen } from '../screens/location/ConfirmLocationScreen';
import { RoomListScreen } from '../screens/main/RoomListScreen';
import { RoomContentScreen } from '../screens/main/RoomContentScreen';
import { CreateRoomScreen } from '../screens/room/CreateRoomScreen';
import { CreateProposalScreen } from '../screens/proposal/CreateProposalScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { PremiumScreen } from '../screens/premium/PremiumScreen';
import { AdminPanelScreen } from '../screens/admin/AdminPanelScreen';
import { Colors } from '../constants/colors';

const Stack = createNativeStackNavigator();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'slide_from_right',
        }}
      >
        {/* Splash */}
        <Stack.Screen name="Splash" component={SplashScreen} />

        {/* Auth Flow */}
        <Stack.Group name="Auth">
          <Stack.Screen name="Auth" component={LoginScreen} />
          <Stack.Screen name="OTP" component={OTPScreen} />
          <Stack.Screen name="Nickname" component={NicknameScreen} />
          <Stack.Screen name="KVKK" component={KVKKScreen} />
          <Stack.Screen name="LocationPermission" component={LocationPermissionScreen} />
        </Stack.Group>

        {/* Location Selection */}
        <Stack.Screen name="CitySelection" component={CitySelectionScreen} />
        <Stack.Screen name="DistrictSelection" component={DistrictSelectionScreen} />
        <Stack.Screen name="ConfirmLocation" component={ConfirmLocationScreen} />

        {/* Main App */}
        <Stack.Group name="Main">
          <Stack.Screen name="Main" component={RoomListScreen} />
          <Stack.Screen name="RoomContent" component={RoomContentScreen} />
          <Stack.Screen name="CreateRoom" component={CreateRoomScreen} />
          <Stack.Screen name="CreateProposal" component={CreateProposalScreen} />
        </Stack.Group>

        {/* Profile & Settings */}
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Premium" component={PremiumScreen} />
        <Stack.Screen name="Admin" component={AdminPanelScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
