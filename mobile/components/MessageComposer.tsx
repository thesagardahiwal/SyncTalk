import React, { useState, useEffect, useRef } from 'react';
import { View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { socketService } from '../services/socket';

export const MessageComposer = () => {
  const [text, setText] = useState('');
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleTextChange = (val: string) => {
    setText(val);

    // Emit typing event
    socketService.emitTyping();

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set a new timeout to emit stop_typing
    typingTimeoutRef.current = setTimeout(() => {
      socketService.emitStopTyping();
    }, 2000);
  };

  const handleSend = () => {
    if (!text.trim()) return;

    socketService.sendMessage(text.trim());
    setText('');
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    socketService.emitStopTyping();
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View className="flex-row items-end px-4 py-3 bg-white border-t border-gray-100">
        <TouchableOpacity className="p-2 mr-2">
          <Ionicons name="add" size={24} color="#6B7280" />
        </TouchableOpacity>
        
        <View className="flex-1 bg-gray-100 rounded-2xl min-h-[40px] max-h-[120px] justify-center px-4 py-2">
          <TextInput
            className="text-base text-gray-900"
            placeholder="Message..."
            placeholderTextColor="#9CA3AF"
            multiline
            value={text}
            onChangeText={handleTextChange}
          />
        </View>

        <TouchableOpacity 
          onPress={handleSend}
          disabled={!text.trim()}
          className={`ml-3 p-3 rounded-full items-center justify-center ${text.trim() ? 'bg-blue-600' : 'bg-gray-200'}`}
        >
          <Ionicons name="send" size={18} color={text.trim() ? '#FFFFFF' : '#9CA3AF'} style={{ marginLeft: 2 }} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};
