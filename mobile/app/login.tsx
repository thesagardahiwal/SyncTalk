import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useAuthStore } from '../store/authStore';
import api from '../services/api';
import { z } from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const loginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').trim(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const [error, setError] = useState<string | null>(null);
  const login = useAuthStore((state) => state.login);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setError(null);
      const response = await api.post('/auth/login', { username: data.username });
      const { user, token } = response.data;
      login(user, token);
    } catch (err: any) {
      console.error('Login Error:', err);
      setError(err.response?.data?.message || 'Failed to login. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white items-center justify-center p-6"
    >
      <View className="w-full max-w-sm">
        <Text className="text-4xl font-bold text-blue-600 mb-2 text-center">SyncTalk</Text>
        <Text className="text-gray-500 text-center mb-8">Enter your username to continue</Text>

        <View className="mb-4">
          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className="w-full bg-gray-100 px-4 py-3 rounded-xl text-gray-800 border border-gray-200"
                placeholder="Username"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                autoCapitalize="none"
                autoCorrect={false}
              />
            )}
          />
          {errors.username && (
            <Text className="text-red-500 text-sm mt-1">{errors.username.message}</Text>
          )}
        </View>

        {error && <Text className="text-red-500 text-sm mb-4 text-center">{error}</Text>}

        <TouchableOpacity
          className="w-full bg-blue-600 py-4 rounded-xl flex-row justify-center items-center"
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-semibold text-lg">Continue</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
