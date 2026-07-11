import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { useChatStore } from '../store/chatStore';
import { Ionicons } from '@expo/vector-icons';

export const ChatHeader = () => {
  const logout = useAuthStore((state) => state.logout);
  const typingUsers = useChatStore((state) => state.typingUsers);

  // Get all typing usernames (excluding current user, though server shouldn't broadcast our own)
  const typingNames = Object.values(typingUsers);
  let typingText = '';
  if (typingNames.length === 1) {
    typingText = `${typingNames[0]} is typing...`;
  } else if (typingNames.length === 2) {
    typingText = `${typingNames[0]} and ${typingNames[1]} are typing...`;
  } else if (typingNames.length > 2) {
    typingText = 'Several people are typing...';
  }

  return (
    <View 
      className="flex-row items-center justify-between px-4 pb-3 bg-white border-b border-gray-100 shadow-sm z-10"
    >
      <View className="flex-row items-center flex-1">
        <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center mr-3">
          <Ionicons name="people" size={24} color="#2563EB" />
        </View>
        <View className="flex-1 justify-center">
          <Text className="text-lg font-bold text-gray-900">Global Chat</Text>
          {typingText ? (
            <Text className="text-xs text-blue-500 font-medium" numberOfLines={1}>
              {typingText}
            </Text>
          ) : (
            <Text className="text-xs text-green-500 font-medium">Online</Text>
          )}
        </View>
      </View>
      <TouchableOpacity 
        onPress={() => logout()}
        className="p-2 rounded-full bg-gray-50"
      >
        <Ionicons name="log-out-outline" size={22} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );
};
