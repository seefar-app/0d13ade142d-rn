import { create } from 'zustand';
import { Conversation, Message, Contact, TypingIndicator, GroupChat } from '@/types';

interface ChatState {
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  contacts: Contact[];
  typingIndicators: TypingIndicator[];
  selectedConversation: string | null;
  
  // Conversation actions
  setSelectedConversation: (id: string | null) => void;
  addConversation: (conversation: Conversation) => void;
  updateConversation: (id: string, updates: Partial<Conversation>) => void;
  deleteConversation: (id: string) => void;
  pinConversation: (id: string) => void;
  muteConversation: (id: string) => void;
  
  // Message actions
  sendMessage: (conversationId: string, content: string, mediaUrl?: string, mediaType?: Message['mediaType']) => Message;
  updateMessageStatus: (conversationId: string, messageId: string, status: Message['status']) => void;
  deleteMessage: (conversationId: string, messageId: string, forEveryone?: boolean) => void;
  addReaction: (conversationId: string, messageId: string, emoji: string, userId: string) => void;
  markAsRead: (conversationId: string) => void;
  
  // Contact actions
  addContact: (contact: Contact) => void;
  updateContact: (id: string, updates: Partial<Contact>) => void;
  blockContact: (id: string) => void;
  unblockContact: (id: string) => void;
  
  // Typing indicators
  setTyping: (conversationId: string, userId: string, isTyping: boolean) => void;
  
  // Search
  searchConversations: (query: string) => Conversation[];
  searchMessages: (conversationId: string, query: string) => Message[];
}

const mockContacts: Contact[] = [
  {
    id: 'contact_1',
    phoneNumber: '+1 234 567 8901',
    name: 'Sarah Green',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    isFavorite: true,
    isBlocked: false,
    isOnApp: true,
  },
  {
    id: 'contact_2',
    phoneNumber: '+1 234 567 8902',
    name: 'Mike Forest',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    isFavorite: true,
    isBlocked: false,
    isOnApp: true,
  },
  {
    id: 'contact_3',
    phoneNumber: '+1 234 567 8903',
    name: 'Emma Leaf',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    isFavorite: false,
    isBlocked: false,
    isOnApp: true,
  },
  {
    id: 'contact_4',
    phoneNumber: '+1 234 567 8904',
    name: 'David Woods',
    avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    isFavorite: false,
    isBlocked: false,
    isOnApp: true,
  },
  {
    id: 'contact_5',
    phoneNumber: '+1 234 567 8905',
    name: 'Lisa Meadow',
    avatar: 'https://randomuser.me/api/portraits/women/55.jpg',
    isFavorite: false,
    isBlocked: false,
    isOnApp: true,
  },
  {
    id: 'contact_6',
    phoneNumber: '+1 234 567 8906',
    name: 'James River',
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    isFavorite: false,
    isBlocked: false,
    isOnApp: false,
  },
  {
    id: 'contact_7',
    phoneNumber: '+1 234 567 8907',
    name: 'Olivia Garden',
    avatar: 'https://randomuser.me/api/portraits/women/89.jpg',
    isFavorite: false,
    isBlocked: false,
    isOnApp: true,
  },
];

const mockConversations: Conversation[] = [
  {
    id: 'conv_1',
    participants: ['user_1', 'contact_1'],
    isGroup: false,
    name: 'Sarah Green',
    lastMessage: 'The forest hike was amazing! 🌲',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 5),
    unreadCount: 2,
    isPinned: true,
  },
  {
    id: 'conv_2',
    participants: ['user_1', 'contact_2'],
    isGroup: false,
    name: 'Mike Forest',
    lastMessage: 'See you at the trailhead tomorrow!',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 30),
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: 'conv_3',
    participants: ['user_1', 'contact_1', 'contact_2', 'contact_3'],
    isGroup: true,
    name: 'Nature Explorers 🌿',
    groupAvatar: 'https://source.unsplash.com/featured/200x200/?forest,group',
    lastMessage: 'Emma: Who is coming this weekend?',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60),
    unreadCount: 5,
    isPinned: true,
  },
  {
    id: 'conv_4',
    participants: ['user_1', 'contact_4'],
    isGroup: false,
    name: 'David Woods',
    lastMessage: 'The sunset photos look incredible!',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 3),
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: 'conv_5',
    participants: ['user_1', 'contact_5'],
    isGroup: false,
    name: 'Lisa Meadow',
    lastMessage: 'Thanks for the recommendations! 🙏',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24),
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: 'conv_6',
    participants: ['user_1', 'contact_2', 'contact_4', 'contact_7'],
    isGroup: true,
    name: 'Weekend Hikers',
    groupAvatar: 'https://source.unsplash.com/featured/200x200/?hiking,mountains',
    lastMessage: 'David: Bring your camera!',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 48),
    unreadCount: 0,
    isPinned: false,
    isMuted: true,
  },
];

const mockMessages: Record<string, Message[]> = {
  conv_1: [
    {
      id: 'msg_1_1',
      conversationId: 'conv_1',
      senderId: 'contact_1',
      content: 'Hey! How was your hike yesterday?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_1_2',
      conversationId: 'conv_1',
      senderId: 'user_1',
      content: 'It was absolutely beautiful! The trails were so peaceful 🌲',
      timestamp: new Date(Date.now() - 1000 * 60 * 55),
      status: 'read',
      reactions: [{ userId: 'contact_1', emoji: '❤️', timestamp: new Date() }],
    },
    {
      id: 'msg_1_3',
      conversationId: 'conv_1',
      senderId: 'user_1',
      content: '',
      mediaUrl: 'https://source.unsplash.com/featured/800x600/?forest,trail',
      mediaType: 'image',
      timestamp: new Date(Date.now() - 1000 * 60 * 50),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_1_4',
      conversationId: 'conv_1',
      senderId: 'contact_1',
      content: 'Wow! That looks amazing! Where is this?',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_1_5',
      conversationId: 'conv_1',
      senderId: 'user_1',
      content: 'It\'s the Emerald Forest trail, about 2 hours north. We should go together sometime!',
      timestamp: new Date(Date.now() - 1000 * 60 * 40),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_1_6',
      conversationId: 'conv_1',
      senderId: 'contact_1',
      content: 'Yes please! I\'ve been wanting to explore new trails',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_1_7',
      conversationId: 'conv_1',
      senderId: 'contact_1',
      content: 'The forest hike was amazing! 🌲',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      status: 'delivered',
      reactions: [],
    },
  ],
  conv_2: [
    {
      id: 'msg_2_1',
      conversationId: 'conv_2',
      senderId: 'user_1',
      content: 'Hey Mike! Are we still on for tomorrow\'s hike?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_2_2',
      conversationId: 'conv_2',
      senderId: 'contact_2',
      content: 'Absolutely! I can\'t wait 🏔️',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_2_3',
      conversationId: 'conv_2',
      senderId: 'contact_2',
      content: 'See you at the trailhead tomorrow!',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: 'read',
      reactions: [],
    },
  ],
  conv_3: [
    {
      id: 'msg_3_1',
      conversationId: 'conv_3',
      senderId: 'contact_2',
      content: 'Hey everyone! Planning a group hike this weekend',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_3_2',
      conversationId: 'conv_3',
      senderId: 'user_1',
      content: 'Count me in! 🙋‍♂️',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.5),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_3_3',
      conversationId: 'conv_3',
      senderId: 'contact_1',
      content: 'Me too! Where are we going?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: 'read',
      reactions: [],
    },
    {
      id: 'msg_3_4',
      conversationId: 'conv_3',
      senderId: 'contact_2',
      content: 'I was thinking the Pine Valley trail. It\'s gorgeous this time of year!',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
      status: 'read',
      reactions: [{ userId: 'contact_1', emoji: '👍', timestamp: new Date() }],
    },
    {
      id: 'msg_3_5',
      conversationId: 'conv_3',
      senderId: 'contact_3',
      content: 'Who is coming this weekend?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      status: 'delivered',
      reactions: [],
    },
  ],
};

export const useStore = create<ChatState>((set, get) => ({
  conversations: mockConversations,
  messages: mockMessages,
  contacts: mockContacts,
  typingIndicators: [],
  selectedConversation: null,

  setSelectedConversation: (id) => set({ selectedConversation: id }),

  addConversation: (conversation) => {
    set((state) => ({
      conversations: [conversation, ...state.conversations],
    }));
  },

  updateConversation: (id, updates) => {
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === id ? { ...conv, ...updates } : conv
      ),
    }));
  },

  deleteConversation: (id) => {
    set((state) => ({
      conversations: state.conversations.filter((conv) => conv.id !== id),
    }));
  },

  pinConversation: (id) => {
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === id ? { ...conv, isPinned: !conv.isPinned } : conv
      ),
    }));
  },

  muteConversation: (id) => {
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === id ? { ...conv, isMuted: !conv.isMuted } : conv
      ),
    }));
  },

  sendMessage: (conversationId, content, mediaUrl, mediaType) => {
    const newMessage: Message = {
      id: 'msg_' + Date.now(),
      conversationId,
      senderId: 'user_1',
      content,
      mediaUrl,
      mediaType,
      timestamp: new Date(),
      status: 'sending',
      reactions: [],
    };

    set((state) => ({
      messages: {
        ...state.messages,
        [conversationId]: [...(state.messages[conversationId] || []), newMessage],
      },
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              lastMessage: content || (mediaType ? `📷 ${mediaType}` : ''),
              lastMessageTime: new Date(),
            }
          : conv
      ),
    }));

    // Simulate message status updates
    setTimeout(() => {
      get().updateMessageStatus(conversationId, newMessage.id, 'sent');
    }, 500);

    setTimeout(() => {
      get().updateMessageStatus(conversationId, newMessage.id, 'delivered');
    }, 1500);

    setTimeout(() => {
      get().updateMessageStatus(conversationId, newMessage.id, 'read');
    }, 3000);

    return newMessage;
  },

  updateMessageStatus: (conversationId, messageId, status) => {
    set((state) => ({
      messages: {
        ...state.messages,
        [conversationId]: (state.messages[conversationId] || []).map((msg) =>
          msg.id === messageId ? { ...msg, status } : msg
        ),
      },
    }));
  },

  deleteMessage: (conversationId, messageId, forEveryone = false) => {
    set((state) => ({
      messages: {
        ...state.messages,
        [conversationId]: (state.messages[conversationId] || []).map((msg) =>
          msg.id === messageId
            ? { ...msg, isDeleted: true, deletedForEveryone: forEveryone, content: '' }
            : msg
        ),
      },
    }));
  },

  addReaction: (conversationId, messageId, emoji, userId) => {
    set((state) => ({
      messages: {
        ...state.messages,
        [conversationId]: (state.messages[conversationId] || []).map((msg) =>
          msg.id === messageId
            ? {
                ...msg,
                reactions: [
                  ...msg.reactions.filter((r) => r.userId !== userId),
                  { userId, emoji, timestamp: new Date() },
                ],
              }
            : msg
        ),
      },
    }));
  },

  markAsRead: (conversationId) => {
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
      ),
    }));
  },

  addContact: (contact) => {
    set((state) => ({
      contacts: [...state.contacts, contact],
    }));
  },

  updateContact: (id, updates) => {
    set((state) => ({
      contacts: state.contacts.map((contact) =>
        contact.id === id ? { ...contact, ...updates } : contact
      ),
    }));
  },

  blockContact: (id) => {
    set((state) => ({
      contacts: state.contacts.map((contact) =>
        contact.id === id ? { ...contact, isBlocked: true } : contact
      ),
    }));
  },

  unblockContact: (id) => {
    set((state) => ({
      contacts: state.contacts.map((contact) =>
        contact.id === id ? { ...contact, isBlocked: false } : contact
      ),
    }));
  },

  setTyping: (conversationId, userId, isTyping) => {
    set((state) => ({
      typingIndicators: isTyping
        ? [
            ...state.typingIndicators.filter(
              (t) => !(t.conversationId === conversationId && t.userId === userId)
            ),
            { conversationId, userId, isTyping },
          ]
        : state.typingIndicators.filter(
            (t) => !(t.conversationId === conversationId && t.userId === userId)
          ),
    }));
  },

  searchConversations: (query) => {
    const { conversations } = get();
    const lowerQuery = query.toLowerCase();
    return conversations.filter(
      (conv) =>
        conv.name.toLowerCase().includes(lowerQuery) ||
        conv.lastMessage.toLowerCase().includes(lowerQuery)
    );
  },

  searchMessages: (conversationId, query) => {
    const { messages } = get();
    const lowerQuery = query.toLowerCase();
    return (messages[conversationId] || []).filter((msg) =>
      msg.content.toLowerCase().includes(lowerQuery)
    );
  },
}));