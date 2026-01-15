import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  Pressable,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { SearchBar } from '@/components/shared/SearchBar';
import { ContactItem } from '@/components/shared/ContactItem';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Contact } from '@/types';
import { Colors } from '@/constants/Colors';

interface ContactSection {
  title: string;
  data: Contact[];
}

export default function ContactsScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { contacts, conversations, addConversation } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filteredContacts = useMemo(() => {
    if (!searchQuery) return contacts;
    const query = searchQuery.toLowerCase();
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.phoneNumber.includes(searchQuery)
    );
  }, [contacts, searchQuery]);

  const sections: ContactSection[] = useMemo(() => {
    const onApp = filteredContacts.filter((c) => c.isOnApp && !c.isBlocked);
    const notOnApp = filteredContacts.filter((c) => !c.isOnApp);
    const favorites = onApp.filter((c) => c.isFavorite);
    const regular = onApp.filter((c) => !c.isFavorite);

    const result: ContactSection[] = [];

    if (favorites.length > 0) {
      result.push({ title: 'Favorites', data: favorites });
    }
    if (regular.length > 0) {
      result.push({ title: 'Contacts on Forest Chat', data: regular });
    }
    if (notOnApp.length > 0) {
      result.push({ title: 'Invite to Forest Chat', data: notOnApp });
    }

    return result;
  }, [filteredContacts]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleContactPress = (contact: Contact) => {
    if (!contact.isOnApp) {
      // Show invite action
      return;
    }

    // Check if conversation exists
    const existingConv = conversations.find(
      (c) => !c.isGroup && c.participants.includes(contact.id)
    );

    if (existingConv) {
      router.push(`/chat/${existingConv.id}`);
    } else {
      // Create new conversation
      const newConv = {
        id: 'conv_' + Date.now(),
        participants: ['user_1', contact.id],
        isGroup: false,
        name: contact.name,
        lastMessage: '',
        lastMessageTime: new Date(),
        unreadCount: 0,
      };
      addConversation(newConv);
      router.push(`/chat/${newConv.id}`);
    }
  };

  const handleNewGroup = () => {
    router.push('/group/create');
  };

  const renderHeader = () => (
    <>
      <LinearGradient
        colors={Colors.gradients.forest as [string, string, ...string[]]}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <Text style={styles.headerTitle}>Contacts</Text>
        <Text style={styles.headerSubtitle}>
          {contacts.filter((c) => c.isOnApp).length} friends on Forest Chat
        </Text>
      </LinearGradient>

      <View style={[styles.searchContainer, { backgroundColor: colors.background }]}>
        <SearchBar
          placeholder="Search contacts..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Quick Actions */}
      <Animated.View
        entering={FadeInDown.delay(100).duration(300)}
        style={styles.quickActions}
      >
        <QuickAction
          icon="people-outline"
          label="New Group"
          onPress={handleNewGroup}
        />
        <QuickAction
          icon="person-add-outline"
          label="New Contact"
          onPress={() => {}}
        />
        <QuickAction
          icon="qr-code-outline"
          label="Scan QR"
          onPress={() => {}}
        />
      </Animated.View>
    </>
  );

  const renderSectionHeader = ({ section }: { section: ContactSection }) => (
    <View
      style={[
        styles.sectionHeader,
        { backgroundColor: colors.backgroundSecondary },
      ]}
    >
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
        {section.title}
      </Text>
      <Text style={[styles.sectionCount, { color: colors.textTertiary }]}>
        {section.data.length}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <ContactItem
            contact={item}
            onPress={() => handleContactPress(item)}
            index={index}
            showInvite={!item.isOnApp}
          />
        )}
        renderSectionHeader={renderSectionHeader}
        ListHeaderComponent={renderHeader}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}

function QuickAction({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  const { colors } = useTheme();

  return (
    <Pressable
      style={[styles.quickAction, { backgroundColor: colors.backgroundSecondary }]}
      onPress={onPress}
    >
      <View style={[styles.quickActionIcon, { backgroundColor: colors.tintLight }]}>
        <Ionicons name={icon} size={22} color={colors.primary} />
      </View>
      <Text style={[styles.quickActionLabel, { color: colors.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  searchContainer: {
    marginTop: -16,
    paddingTop: 8,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionCount: {
    fontSize: 13,
  },
});