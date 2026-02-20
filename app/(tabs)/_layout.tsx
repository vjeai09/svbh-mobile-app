import { Tabs } from 'expo-router';
import { View, Text, Image, Platform } from 'react-native';
import { COLORS, LOGO_URL } from '../../constants/colors';

type TabIconProps = { focused: boolean; emoji: string; label: string };

function TabIcon({ focused, emoji, label }: TabIconProps) {
  return (
    <View style={{ alignItems: 'center', paddingTop: 4 }}>
      <Text style={{ fontSize: 20 }}>{emoji}</Text>
      <Text
        style={{
          fontSize: 9,
          marginTop: 2,
          color: focused ? COLORS.gold : COLORS.muted,
          fontWeight: focused ? '700' : '400',
          letterSpacing: 0.5,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

function HeaderLogo() {
  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 6 }}>
      <Image
        source={{ uri: LOGO_URL }}
        style={{ width: 120, height: 36 }}
        resizeMode="contain"
      />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: COLORS.card,
          borderBottomColor: COLORS.gold3,
          borderBottomWidth: 0.5,
          elevation: 0,
          shadowOpacity: 0,
          height: Platform.OS === 'ios' ? 88 : 60,
        },
        headerTitle: () => <HeaderLogo />,
        headerTitleAlign: 'left' as const,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.gold3,
          borderTopWidth: 0.5,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 6,
          elevation: 20,
          shadowColor: COLORS.gold,
          shadowOpacity: 0.2,
          shadowRadius: 12,
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: COLORS.gold,
        tabBarInactiveTintColor: COLORS.muted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} emoji="✨" label="HOME" />
          ),
        }}
      />
      <Tabs.Screen
        name="venues"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} emoji="🏛️" label="VENUES" />
          ),
        }}
      />
      <Tabs.Screen
        name="book"
        options={{
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                backgroundColor: focused ? COLORS.gold : COLORS.gold3,
                borderRadius: 36,
                width: 56,
                height: 56,
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 12,
                shadowColor: COLORS.gold,
                shadowOpacity: 0.6,
                shadowRadius: 10,
                elevation: 8,
              }}
            >
              <Text style={{ fontSize: 22 }}>📋</Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="reviews"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} emoji="⭐" label="REVIEWS" />
          ),
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} emoji="📞" label="CONTACT" />
          ),
        }}
      />
    </Tabs>
  );
}
