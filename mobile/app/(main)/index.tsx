import React from 'react';
import { View, KeyboardAvoidingView, Platform } from 'react-native';
import { useChatStore } from '../../store/chatStore';
import { ChatHeader } from '../../components/ChatHeader';
import { MessageItem } from '../../components/MessageItem';
import { MessageComposer } from '../../components/MessageComposer';
import { FlashList } from '@shopify/flash-list';

export default function ChatScreen() {
  const messages = useChatStore((state) => state.messages);
  return (
    <View className="flex-1 py-2 bg-[#F9FAFB]">
      <ChatHeader />
      
      <View className="flex-1 w-full px-2">
        <FlashList
          data={messages}
          renderItem={({ item }) => <MessageItem message={item} />}
          // estimatedItemSize={70}
          
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 10 }}
        />
      </View>
      
      <MessageComposer />
    </View>
  );
}
