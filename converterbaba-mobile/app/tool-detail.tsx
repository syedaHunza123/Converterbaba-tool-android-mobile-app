import { useLocalSearchParams, useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
  TextInput,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { apiClient } from '@/lib/api-client';
import { StorageService } from '@/lib/storage';
import { TOOLS } from '@/lib/tools';

export default function ToolDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { toolId } = useLocalSearchParams<{ toolId: string }>();

  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState('');
  const [showPasswordInput, setShowPasswordInput] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const surfaceColor = useThemeColor(
    { light: '#F2F2F7', dark: '#2C2C2E' },
    'background'
  );

  // Find the tool
  const tool = TOOLS.find(t => t.id === toolId);

  if (!tool) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Tool not found</ThemedText>
      </ThemedView>
    );
  }

  const handleSelectFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
      });

      if (!result.canceled && result.assets.length > 0) {
        setSelectedFile(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to select file');
    }
  };

  const handleConvert = async () => {
    if (!selectedFile) {
      Alert.alert('Error', 'Please select a file first');
      return;
    }

    // Check if password is required
    if ((tool.id === 'pdf-protect' || tool.id === 'pdf-unlock') && !password) {
      Alert.alert('Error', 'Please enter a password');
      return;
    }

    try {
      setLoading(true);

      // Read file and convert to blob
      const fileUri = selectedFile.uri;
      
      // Fetch the file from URI
      const response = await fetch(fileUri);
      const blob = await response.blob();

      // Create a proper File object with the correct name
      const fileName = selectedFile.name || `file_${Date.now()}`;
      const mimeType = selectedFile.mimeType || 'application/octet-stream';
      
      // Create File using blob with proper name and type
      const file = new File([blob], fileName, { type: mimeType });
      
      console.log('File created:', { name: file.name, size: file.size, type: file.type });

      // Call API
      const options = password ? { password } : undefined;
      const result = await apiClient.convertFile(tool.id, file, options);
      
      console.log('Conversion result:', result);

      if (!result.success) {
        Alert.alert('Conversion Failed', result.error || 'Unknown error occurred');
        await StorageService.addToHistory(tool.id, tool.name, selectedFile.name, false);
        return;
      }

      // Record successful conversion
      await StorageService.addToHistory(tool.id, tool.name, selectedFile.name, true);

      // Download the file
      if (result.file_url) {
        const fileName = result.file_name || `converted_${Date.now()}`;

        try {
          // For mobile, use expo-sharing
          if (Platform.OS !== 'web') {
            if (await Sharing.isAvailableAsync()) {
              await Sharing.shareAsync(result.file_url, {
                mimeType: 'application/octet-stream',
                dialogTitle: 'Save Converted File',
              });
            }
          } else {
            // For web, use simple download
            await apiClient.downloadFile(result.file_url, fileName);
          }
        } catch (downloadError) {
          console.error('Download error:', downloadError);
        }

        Alert.alert('Success', 'File converted successfully!');
        setSelectedFile(null);
        setPassword('');
      }
    } catch (error) {
      console.error('Conversion error:', error);
      Alert.alert('Error', error instanceof Error ? error.message : 'Conversion failed');
      await StorageService.addToHistory(tool.id, tool.name, selectedFile?.name || 'unknown', false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={[styles.container, { paddingTop: Math.max(insets.top, 16) }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText style={styles.headerTitle}>{tool.name}</ThemedText>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Tool Icon and Description */}
        <View style={[styles.toolCard, { backgroundColor: surfaceColor }]}>
          <ThemedText style={styles.toolIcon}>{tool.icon}</ThemedText>
          <ThemedText style={styles.toolName}>{tool.name}</ThemedText>
          <ThemedText style={styles.toolDescription}>{tool.description}</ThemedText>
        </View>

        {/* File Selection */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Select File</ThemedText>
          <Pressable
            onPress={handleSelectFile}
            style={[styles.selectButton, { backgroundColor: tintColor }]}
          >
            <ThemedText style={styles.selectButtonText}>
              {selectedFile ? '✓ File Selected' : '📁 Choose File'}
            </ThemedText>
          </Pressable>

          {selectedFile && (
            <View style={[styles.fileInfo, { backgroundColor: surfaceColor }]}>
              <ThemedText style={styles.fileInfoLabel}>Selected File:</ThemedText>
              <ThemedText style={styles.fileName} numberOfLines={1}>
                {selectedFile.name}
              </ThemedText>
              <ThemedText style={styles.fileSize}>
                Size: {(selectedFile.size ? selectedFile.size / 1024 / 1024 : 0).toFixed(2)} MB
              </ThemedText>
            </View>
          )}
        </View>

        {/* Password Input (if needed) */}
        {(tool.id === 'pdf-protect' || tool.id === 'pdf-unlock') && (
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>
              {tool.id === 'pdf-protect' ? 'Set Password' : 'Enter Password'}
            </ThemedText>
            <TextInput
              style={[styles.passwordInput, { color: textColor, borderColor: tintColor }]}
              placeholder={tool.id === 'pdf-protect' ? 'Enter new password' : 'Enter PDF password'}
              placeholderTextColor={textColor + '80'}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>
        )}

        {/* Convert Button */}
        <Pressable
          onPress={handleConvert}
          disabled={loading || !selectedFile}
          style={[
            styles.convertButton,
            {
              backgroundColor: tintColor,
              opacity: loading || !selectedFile ? 0.6 : 1,
            },
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <ThemedText style={styles.convertButtonText}>Convert Now</ThemedText>
          )}
        </Pressable>

        {/* Info Section */}
        <View style={[styles.infoSection, { backgroundColor: surfaceColor }]}>
          <ThemedText style={styles.infoTitle}>ℹ️ Information</ThemedText>
          <ThemedText style={styles.infoText}>
            • Your file is processed securely on our servers{'\n'}
            • Files are automatically deleted after conversion{'\n'}
            • Maximum file size: 100MB{'\n'}
            • Conversion typically takes a few seconds
          </ThemedText>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  backButton: {
    marginRight: 12,
    paddingVertical: 4,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  toolCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  toolIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  toolName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  toolDescription: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  selectButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  fileInfo: {
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },
  fileInfoLabel: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  fileSize: {
    fontSize: 12,
    opacity: 0.5,
  },
  passwordInput: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  convertButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  convertButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  infoSection: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.7,
  },
});
