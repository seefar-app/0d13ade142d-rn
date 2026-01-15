import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Avatar } from '@/components/ui/Avatar';
import { MessageBubble } from '@/components/shared/MessageBubble';
import { ChatInput } from '@/components/shared/ChatInput';
import { TypingIndicator } from '@/components/shared/TypingIndicator';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Message } from '@/types';

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  
  const {
    conversations,
    messages,
    contacts,
    typingIndicators,
    sendMessage,
    markAsRead,
    setTyping,
  } = useStore();

  const conversation = conversations.find((c) => c.id === id);
  const chatMessages = messages[id || ''] || [];
  const [showTyping, setShowTyping] = useState(false);

  useEffect(() => {
    if (id) {
      markAsRead(id);
    }
  }, [id]);

  // Simulate typing indicator
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTyping(true);
      setTimeout(() => setShowTyping(false), 3000);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const otherParticipant = useMemo(() => {
    if (!conversation || conversation.isGroup) return null;
    const participantId = conversation.participants.find((p) => p !== 'user_1');
    return contacts.find((c) => c.id === participantId);
  }, [conversation, contacts]);

  const handleSend = (text: string) => {
    if (id) {
      sendMessage(id, text);
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  };

  const handleAttachPress = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0] && id) {
      sendMessage(id, '', result.assets[0].uri, 'image');
    }
  };

  const handleImagePress = (message: Message) => {
    router.push(`/media/${message.id}`);
  };

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isOwn = item.senderId === 'user_1';
    const showAvatar = conversation?.isGroup && !isOwn;
    const sender = contacts.find((c) => c.id === item.senderId);

    return (
      <MessageBubble
        message={item}
        isOwn={isOwn}
        showAvatar={showAvatar}
        senderName={sender?.name}
        senderAvatar={sender?.avatar}
        onImagePress={handleImagePress}
        index={index}
      />
    );
  };

  if (!conversation) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Conversation not found</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.backgroundSecondary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <Animated.View
        entering={FadeIn.duration(300)}
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            backgroundColor: isDark ? 'rgba(17, 24, 39, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            borderBottomColor: colors.border,
          },
        ]}
      >
        <BlurView
          tint={isDark ? 'dark' : 'light'}
          intensity={80}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.headerContent}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>

          <Pressable style={styles.headerInfo}>
            <Avatar
              source={
                conversation.isGroup
                  ? conversation.groupAvatar
                  : otherParticipant?.avatar
              }
              name={conversation.name}
              size="md"
              showStatus={!conversation.isGroup}
              isOnline={true}
            />
            <View style={styles.headerTextContainer}>
              <Text
                style={[styles.headerName, { color: colors.text }]}
                numberOfLines={1}
              >
                {conversation.name}
              </Text>
              <Text
                style={[styles.headerStatus, { color: colors.primary }]}
              >
                {showTyping
                  ? 'typing...'
                  : conversation.isGroup
                  ? `${conversation.participants.length} members`
                  : 'Online'}
              </Text>
            </View>
          </Pressable>

          <View style={styles.headerActions}>
            <Pressable style={styles.actionButton}>
              <Ionicons name="videocam-outline" size={24} color={colors.primary} />
            </Pressable>
            <Pressable style={styles.actionButton}>
              <Ionicons name="call-outline" size={22} color={colors.primary} />
            </Pressable>
            <Pressable style={styles.actionButton}>
              <Ionicons
                name="ellipsis-vertical"
                size={22}
                color={colors.text}
              />
            </Pressable>
          </View>
        </View>
      </Animated.View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={chatMessages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={[
          styles.messagesList,
          { paddingBottom: 16 },
        ]}
        showsVerticalScrollIndicator={false}
        inverted={false}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: false })
        }
        ListFooterComponent={
          showTyping ? (
            <Animated.View entering={SlideInDown.duration(200)}>
              <TypingIndicator />
            </Animated.View>
          ) : null
        }
      />

      {/* Input */}
      <ChatInput
        onSend={handleSend}
        onAttachPress={handleAttachPress}
        onCameraPress={() => {}}
        onVoicePress={() => {}}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    borderBottomWidth: 1,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  headerInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 4,
  },
  headerTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  headerName: {
    fontSize: 17,
    fontWeight: '600',
  },
  headerStatus: {
    fontSize: 13,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
  },
  messagesList: {
    paddingTop: 16,
  },
});