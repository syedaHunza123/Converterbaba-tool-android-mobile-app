import { useRouter } from 'expo-router';
import { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  TextInput,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { TOOLS, CATEGORIES, searchTools, getToolsByCategory } from '@/lib/tools';

const TOOL_ICONS: Record<string, string> = {
  'doc.text': '📄',
  'doc.fill': '📑',
  'doc.zipper': '📦',
  'lock.fill': '🔒',
  'lock.open.fill': '🔓',
  'photo.fill': '🖼️',
  'tablecells.fill': '📊',
  'curlybraces': '{}',
  'waveform.circle.fill': '🔊',
  'film.fill': '🎬',
  'globe': '🌐',
};

interface ToolCardProps {
  toolId: string;
  name: string;
  description: string;
  icon: string;
  popular?: boolean;
  onPress: () => void;
}

function ToolCard({ toolId, name, description, icon, popular, onPress }: ToolCardProps) {
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const surfaceColor = useThemeColor(
    { light: '#F2F2F7', dark: '#2C2C2E' },
    'background'
  );

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.toolCard,
        {
          backgroundColor: surfaceColor,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={styles.cardHeader}>
        <ThemedText style={styles.toolIcon}>
          {TOOL_ICONS[icon] || '📄'}
        </ThemedText>
        {popular && (
          <View style={[styles.popularBadge, { backgroundColor: tintColor }]}>
            <ThemedText style={styles.popularText}>Popular</ThemedText>
          </View>
        )}
      </View>
      <ThemedText style={styles.toolName} numberOfLines={2}>
        {name}
      </ThemedText>
      <ThemedText style={styles.toolDescription} numberOfLines={2}>
        {description}
      </ThemedText>
      <Pressable
        style={[styles.useToolButton, { backgroundColor: tintColor }]}
        onPress={onPress}
      >
        <ThemedText style={styles.useToolButtonText}>Use Tool</ThemedText>
      </Pressable>
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isSearching, setIsSearching] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const placeholderColor = useThemeColor(
    { light: '#999999', dark: '#666666' },
    'text'
  );

  // Filter tools based on search and category
  const filteredTools = useMemo(() => {
    let tools = selectedCategory === 'all'
      ? TOOLS
      : getToolsByCategory(selectedCategory);

    if (searchQuery.trim()) {
      tools = searchTools(searchQuery);
    }

    return tools;
  }, [searchQuery, selectedCategory]);

  const handleToolPress = (toolId: string) => {
    router.push({
      pathname: '/tool-detail',
      params: { toolId },
    });
  };

  return (
    <ThemedView style={[styles.container, { paddingTop: Math.max(insets.top, 16) }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <ThemedText style={styles.headerTitle}>ConverterBaba</ThemedText>
          <ThemedText style={styles.headerSubtitle}>Free File Conversion Tools</ThemedText>
        </View>
        <View style={styles.headerButtons}>
          <Pressable
            onPress={() => router.push('/history')}
            style={styles.headerButton}
          >
            <ThemedText style={styles.headerButtonText}>📊</ThemedText>
          </Pressable>
          <Pressable
            onPress={() => router.push('/about')}
            style={styles.headerButton}
          >
            <ThemedText style={styles.headerButtonText}>ℹ️</ThemedText>
          </Pressable>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: useThemeColor(
                { light: '#F2F2F7', dark: '#2C2C2E' },
                'background'
              ),
              color: textColor,
            },
          ]}
          placeholder="Search tools..."
          placeholderTextColor={placeholderColor}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onFocus={() => setIsSearching(true)}
          onBlur={() => setIsSearching(false)}
        />
      </View>

      {/* Category Tabs */}
      {!searchQuery && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {CATEGORIES.map(category => (
            <Pressable
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              style={[
                styles.categoryTab,
                selectedCategory === category.id && {
                  backgroundColor: tintColor,
                  borderColor: tintColor,
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.categoryTabText,
                  selectedCategory === category.id && { color: '#FFFFFF' },
                ]}
              >
                {category.name}
              </ThemedText>
            </Pressable>
          ))}
        </ScrollView>
      )}

      {/* Tools Grid */}
      <FlatList
        data={filteredTools}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.gridContent}
        renderItem={({ item }) => (
          <ToolCard
            toolId={item.id}
            name={item.name}
            description={item.description}
            icon={item.icon}
            popular={item.popular}
            onPress={() => handleToolPress(item.id)}
          />
        )}
        scrollEnabled={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <ThemedText style={styles.emptyStateText}>
              No tools found matching your search
            </ThemedText>
          </View>
        }
      />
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.6,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    padding: 8,
  },
  headerButtonText: {
    fontSize: 20,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  categoriesContent: {
    gap: 8,
  },
  categoryTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    backgroundColor: 'transparent',
  },
  categoryTabText: {
    fontSize: 13,
    fontWeight: '500',
  },
  gridContent: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  toolCard: {
    width: '48%',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: '1%',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  toolIcon: {
    fontSize: 32,
  },
  popularBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  popularText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  toolName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    lineHeight: 18,
  },
  toolDescription: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 8,
    lineHeight: 16,
  },
  useToolButton: {
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  useToolButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    opacity: 0.6,
    textAlign: 'center',
  },
});
