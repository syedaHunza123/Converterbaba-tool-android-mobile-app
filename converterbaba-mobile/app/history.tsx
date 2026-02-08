import { useRouter, useFocusEffect } from 'expo-router';
import { useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { StorageService, ConversionHistory } from '@/lib/storage';

export default function HistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalConversions: 0,
    successfulConversions: 0,
    failedConversions: 0,
  });

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const surfaceColor = useThemeColor(
    { light: '#F2F2F7', dark: '#2C2C2E' },
    'background'
  );
  const successColor = '#34C759';
  const errorColor = '#FF3B30';

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);
      const [historyData, statsData] = await Promise.all([
        StorageService.getHistory(),
        StorageService.getStatistics(),
      ]);
      setHistory(historyData);
      setStats({
        totalConversions: statsData.totalConversions,
        successfulConversions: statsData.successfulConversions,
        failedConversions: statsData.failedConversions,
      });
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [loadHistory])
  );

  const handleClearHistory = () => {
    Alert.alert('Clear History', 'Are you sure you want to clear all conversion history?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          await StorageService.clearHistory();
          loadHistory();
        },
      },
    ]);
  };

  const handleDeleteEntry = (id: string) => {
    Alert.alert('Delete Entry', 'Remove this conversion from history?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await StorageService.deleteHistoryEntry(id);
          loadHistory();
        },
      },
    ]);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString();
  };

  return (
    <ThemedView style={[styles.container, { paddingTop: Math.max(insets.top, 16) }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText style={styles.headerTitle}>History</ThemedText>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={tintColor} />
        </View>
      ) : (
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          {/* Statistics */}
          <View style={styles.statsSection}>
            <ThemedText style={styles.statsSectionTitle}>Statistics</ThemedText>
            <View style={styles.statsGrid}>
              <View style={[styles.statCard, { backgroundColor: surfaceColor }]}>
                <ThemedText style={styles.statValue}>{stats.totalConversions}</ThemedText>
                <ThemedText style={styles.statLabel}>Total Conversions</ThemedText>
              </View>
              <View style={[styles.statCard, { backgroundColor: surfaceColor }]}>
                <ThemedText style={[styles.statValue, { color: successColor }]}>
                  {stats.successfulConversions}
                </ThemedText>
                <ThemedText style={styles.statLabel}>Successful</ThemedText>
              </View>
              <View style={[styles.statCard, { backgroundColor: surfaceColor }]}>
                <ThemedText style={[styles.statValue, { color: errorColor }]}>
                  {stats.failedConversions}
                </ThemedText>
                <ThemedText style={styles.statLabel}>Failed</ThemedText>
              </View>
            </View>
          </View>

          {/* History List */}
          <View style={styles.historySection}>
            <View style={styles.historyHeader}>
              <ThemedText style={styles.historySectionTitle}>Recent Conversions</ThemedText>
              {history.length > 0 && (
                <Pressable onPress={handleClearHistory}>
                  <ThemedText style={[styles.clearButton, { color: errorColor }]}>
                    Clear All
                  </ThemedText>
                </Pressable>
              )}
            </View>

            {history.length === 0 ? (
              <View style={styles.emptyState}>
                <ThemedText style={styles.emptyStateIcon}>📭</ThemedText>
                <ThemedText style={styles.emptyStateText}>
                  No conversion history yet
                </ThemedText>
                <ThemedText style={styles.emptyStateSubtext}>
                  Start converting files to see them here
                </ThemedText>
              </View>
            ) : (
              <FlatList
                data={history}
                keyExtractor={item => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <Pressable
                    onLongPress={() => handleDeleteEntry(item.id)}
                    style={[styles.historyItem, { backgroundColor: surfaceColor }]}
                  >
                    <View style={styles.historyItemContent}>
                      <View style={styles.historyItemHeader}>
                        <ThemedText style={styles.historyItemTool} numberOfLines={1}>
                          {item.toolName}
                        </ThemedText>
                        <View
                          style={[
                            styles.historyItemStatus,
                            {
                              backgroundColor: item.success
                                ? `${successColor}20`
                                : `${errorColor}20`,
                            },
                          ]}
                        >
                          <ThemedText
                            style={[
                              styles.historyItemStatusText,
                              {
                                color: item.success ? successColor : errorColor,
                              },
                            ]}
                          >
                            {item.success ? '✓' : '✗'}
                          </ThemedText>
                        </View>
                      </View>
                      <ThemedText style={styles.historyItemFile} numberOfLines={1}>
                        {item.fileName}
                      </ThemedText>
                      <ThemedText style={styles.historyItemTime}>
                        {formatDate(item.timestamp)}
                      </ThemedText>
                    </View>
                  </Pressable>
                )}
              />
            )}
          </View>

          {/* Info */}
          <View style={[styles.infoBox, { backgroundColor: surfaceColor }]}>
            <ThemedText style={styles.infoText}>
              💡 Tip: Long press on a conversion to delete it from history
            </ThemedText>
          </View>
        </ScrollView>
      )}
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
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsSection: {
    marginBottom: 24,
  },
  statsSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.6,
    textAlign: 'center',
  },
  historySection: {
    marginBottom: 24,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  historySectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptyStateSubtext: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
  },
  historyItem: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  historyItemContent: {
    gap: 8,
  },
  historyItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyItemTool: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  historyItemStatus: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyItemStatusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  historyItemFile: {
    fontSize: 12,
    opacity: 0.6,
  },
  historyItemTime: {
    fontSize: 11,
    opacity: 0.5,
  },
  infoBox: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 32,
  },
  infoText: {
    fontSize: 12,
    lineHeight: 18,
  },
});
