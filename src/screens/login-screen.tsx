import { useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { useAuthStore } from '../stores/auth-store';
import { CLIENT_ID, DISCOVERY, SCOPES } from '../services/spotify-client';

WebBrowser.maybeCompleteAuthSession();

const redirectUri = AuthSession.makeRedirectUri({ scheme: 'bprn' });

export default function LoginScreen() {
  const { setTokens } = useAuthStore();

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: CLIENT_ID,
      scopes: SCOPES,
      usePKCE: true,
      redirectUri,
    },
    DISCOVERY
  );

  useEffect(() => {
    if (response?.type !== 'success') return;
    const { code } = response.params;

    AuthSession.exchangeCodeAsync(
      {
        clientId: CLIENT_ID,
        redirectUri,
        code,
        extraParams: { code_verifier: request!.codeVerifier! },
      },
      DISCOVERY
    ).then((tokenResponse) => {
      setTokens(
        tokenResponse.accessToken,
        tokenResponse.refreshToken ?? '',
        tokenResponse.expiresIn ?? 3600
      );
    });
  }, [response]);

  return (
    <View className="flex-1 bg-black items-center justify-center px-8">
      <Text className="text-white text-5xl font-bold tracking-widest mb-2">bprn</Text>
      <Text className="text-zinc-400 text-base mb-20">BPM × Running</Text>

      <TouchableOpacity
        className="bg-[#1DB954] w-full py-4 rounded-full items-center active:opacity-80"
        onPress={() => promptAsync()}
        disabled={!request}
      >
        {!request ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text className="text-black font-bold text-base">Spotify로 로그인</Text>
        )}
      </TouchableOpacity>

      <Text className="text-zinc-600 text-xs mt-6 text-center">
        Spotify Premium 계정이 필요합니다
      </Text>
    </View>
  );
}
