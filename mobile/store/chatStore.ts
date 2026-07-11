import { create } from 'zustand';

export interface ChatMessage {
  _id: string;
  sender: {
    _id: string;
    username: string;
  };
  text: string;
  status: 'sent' | 'delivered' | 'read';
  createdAt: string;
}

interface ChatState {
  messages: ChatMessage[];
  typingUsers: { [userId: string]: string }; // Map of userId -> username
  onlineUsers: { [userId: string]: boolean };
  setMessages: (messages: ChatMessage[]) => void;
  addMessage: (message: ChatMessage) => void;
  setTyping: (userId: string, username: string) => void;
  removeTyping: (userId: string) => void;
  setOnline: (userId: string, isOnline: boolean) => void;
  updateMessageStatus: (messageId: string, status: 'sent' | 'delivered' | 'read') => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  typingUsers: {},
  onlineUsers: {},
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({ messages: [message, ...state.messages] })),
  setTyping: (userId, username) => set((state) => ({ 
    typingUsers: { ...state.typingUsers, [userId]: username } 
  })),
  removeTyping: (userId) => set((state) => {
    const newTyping = { ...state.typingUsers };
    delete newTyping[userId];
    return { typingUsers: newTyping };
  }),
  setOnline: (userId, isOnline) => set((state) => ({
    onlineUsers: { ...state.onlineUsers, [userId]: isOnline }
  })),
  updateMessageStatus: (messageId, status) => set((state) => ({
    messages: state.messages.map((msg) => 
      msg._id === messageId ? { ...msg, status } : msg
    )
  })),
}));
