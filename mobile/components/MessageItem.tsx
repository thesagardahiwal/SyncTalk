import React from 'react';
import { View, Text } from 'react-native';
import { ChatMessage } from '../store/chatStore';
import { useAuthStore } from '../store/authStore';
import { Ionicons } from '@expo/vector-icons';

interface MessageItemProps {
  message: ChatMessage;
}

export const MessageItem = ({ message }: MessageItemProps) => {
  const currentUser = useAuthStore((state) => state.user);
  const isMine = currentUser?.id === message.sender._id;

  // Format the time
  const date = new Date(message.createdAt);
  const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Status icon logic
  const renderStatus = () => {
    if (!isMine) return null;

    let iconName: keyof typeof Ionicons.glyphMap = 'checkmark-outline';
    let color = '#9CA3AF'; // text-gray-400

    if (message.status === 'delivered') {
      iconName = 'checkmark-done-outline';
    } else if (message.status === 'read') {
      iconName = 'checkmark-done-outline';
      color = '#3B82F6'; // text-blue-500
    }

    return (
      <Ionicons 
        name={iconName} 
        size={14} 
        color={color} 
        style={{ marginLeft: 4 }}
      />
    );
  };

  return (
    <View className={`w-full flex-row my-1 ${isMine ? 'justify-end' : 'justify-start'}`}>
      <View className={`max-w-[75%] px-4 py-2 rounded-2xl ${isMine ? 'bg-blue-600 rounded-tr-sm' : 'bg-white rounded-tl-sm border border-gray-100'}`}>
        {!isMine && (
          <Text className="text-xs font-bold text-gray-800 mb-1">
            {message.sender.username}
          </Text>
        )}
        
        <Text className={`text-[15px] ${isMine ? 'text-white' : 'text-gray-800'}`}>
          {message.text}
        </Text>
        
        <View className="flex-row items-center justify-end mt-1">
          <Text className={`text-[10px] ${isMine ? 'text-blue-100' : 'text-gray-400'}`}>
            {timeString}
          </Text>
          {renderStatus()}
        </View>
      </View>
    </View>
  );
};
