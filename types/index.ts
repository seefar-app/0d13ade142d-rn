export interface User {
  id: string;
  phoneNumber: string;
  name: string;
  avatar: string;
  bio: string;
  status: string;
  lastSeen: Date;
  isOnline: boolean;
  blockedUsers: string[];
}

export interface Conversation {
  id: string;
  participants: string[];
  isGroup: boolean;
  name: string;
  groupAvatar?: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  isPinned?: boolean;
  isMuted?: boolean;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'audio' | 'document';
  timestamp: Date;
  status: MessageStatus;
  reactions: MessageReaction[];
  replyToMessageId?: string;
  isDeleted?: boolean;
  deletedForEveryone?: boolean;
}

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

export interface MessageReaction {
  userId: string;
  emoji: string;
  timestamp: Date;
}

export interface Contact {
  id: string;
  phoneNumber: string;
  name: string;
  avatar: string;
  isFavorite: boolean;
  isBlocked: boolean;
  isOnApp: boolean;
}

export interface GroupChat {
  id: string;
  name: string;
  avatar: string;
  adminId: string;
  members: GroupMember[];
  createdAt: Date;
  description: string;
}

export interface GroupMember {
  userId: string;
  role: 'admin' | 'member';
  joinedAt: Date;
}

export interface TypingIndicator {
  conversationId: string;
  userId: string;
  isTyping: boolean;
}

export interface CallRecord {
  id: string;
  participantIds: string[];
  type: 'voice' | 'video';
  status: 'missed' | 'received' | 'outgoing';
  duration: number;
  timestamp: Date;
}

export interface MediaItem {
  id: string;
  messageId: string;
  url: string;
  type: 'image' | 'video';
  thumbnail?: string;
  timestamp: Date;
}