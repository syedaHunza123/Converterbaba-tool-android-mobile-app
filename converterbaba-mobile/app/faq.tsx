import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: '1',
    question: 'Is ConverterBaba really free?',
    answer:
      'Yes! ConverterBaba is completely free to use. There are no hidden fees, premium tiers, or watermarks. All conversion tools are available to everyone at no cost.',
  },
  {
    id: '2',
    question: 'How secure is my data?',
    answer:
      'Your data is processed securely using industry-standard encryption (SSL/TLS). All files are automatically deleted from our servers within 1 hour of processing. We never store, view, or share your documents with third parties.',
  },
  {
    id: '3',
    question: 'What file formats are supported?',
    answer:
      'We support a wide range of formats including PDF, DOCX, XLSX, CSV, JPG, PNG, MP3, MP4, and more. Each tool specifies its supported input and output formats.',
  },
  {
    id: '4',
    question: 'How fast are the conversions?',
    answer:
      'Most conversions complete in seconds. The speed depends on the file size and the type of conversion. Large files may take a bit longer, but our powerful servers ensure fast processing.',
  },
  {
    id: '5',
    question: 'Can I convert multiple files at once?',
    answer:
      'Currently, you can convert one file at a time. However, you can quickly convert multiple files by using the app repeatedly. We are working on batch conversion features for future updates.',
  },
  {
    id: '6',
    question: 'What is the maximum file size?',
    answer:
      'The maximum file size depends on the specific tool, but most tools support files up to 100MB. For larger files, please contact our support team.',
  },
  {
    id: '7',
    question: 'Do I need to create an account?',
    answer:
      'No, you do not need to create an account to use ConverterBaba. All tools are available to everyone without registration.',
  },
  {
    id: '8',
    question: 'Can I use ConverterBaba offline?',
    answer:
      'ConverterBaba requires an internet connection to process files. However, we are exploring offline capabilities for future versions.',
  },
  {
    id: '9',
    question: 'How do I protect a PDF with a password?',
    answer:
      'Use the "PDF Protect" tool, select your PDF file, set a password, and click Convert. Your password-protected PDF will be ready to download.',
  },
  {
    id: '10',
    question: 'Can I remove a password from a PDF?',
    answer:
      'Yes, use the "PDF Unlock" tool. Enter your PDF and the password (if you know it), and the tool will remove the password protection.',
  },
];

export default function FAQScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const surfaceColor = useThemeColor(
    { light: '#F2F2F7', dark: '#2C2C2E' },
    'background'
  );

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <ThemedView style={[styles.container, { paddingTop: Math.max(insets.top, 16) }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText style={styles.headerTitle}>FAQ</ThemedText>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Introduction */}
        <View style={[styles.introSection, { backgroundColor: surfaceColor }]}>
          <ThemedText style={styles.introTitle}>Frequently Asked Questions</ThemedText>
          <ThemedText style={styles.introText}>
            Find answers to common questions about ConverterBaba
          </ThemedText>
        </View>

        {/* FAQ Items */}
        <View style={styles.faqList}>
          {FAQ_ITEMS.map(item => (
            <Pressable
              key={item.id}
              onPress={() => toggleExpand(item.id)}
              style={[styles.faqItem, { backgroundColor: surfaceColor }]}
            >
              <View style={styles.faqHeader}>
                <ThemedText style={styles.faqQuestion} numberOfLines={2}>
                  {item.question}
                </ThemedText>
                <ThemedText
                  style={[
                    styles.faqToggle,
                    {
                      color: tintColor,
                      transform: [
                        {
                          rotate: expandedId === item.id ? '180deg' : '0deg',
                        },
                      ],
                    },
                  ]}
                >
                  ▼
                </ThemedText>
              </View>

              {expandedId === item.id && (
                <View style={styles.faqAnswerContainer}>
                  <ThemedText style={styles.faqAnswer}>{item.answer}</ThemedText>
                </View>
              )}
            </Pressable>
          ))}
        </View>

        {/* Contact Section */}
        <View style={[styles.contactSection, { backgroundColor: surfaceColor }]}>
          <ThemedText style={styles.contactTitle}>Still have questions?</ThemedText>
          <ThemedText style={styles.contactText}>
            If you cannot find the answer you are looking for, please contact our support team.
          </ThemedText>
          <Pressable
            style={[styles.contactButton, { backgroundColor: tintColor }]}
            onPress={() => {
              // In a real app, this would open a contact form or email
            }}
          >
            <ThemedText style={styles.contactButtonText}>Contact Support</ThemedText>
          </Pressable>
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
  introSection: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  introTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  introText: {
    fontSize: 14,
    opacity: 0.6,
  },
  faqList: {
    gap: 12,
    marginBottom: 24,
  },
  faqItem: {
    borderRadius: 12,
    padding: 16,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    lineHeight: 20,
  },
  faqToggle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2,
  },
  faqAnswerContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  faqAnswer: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.7,
  },
  contactSection: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 13,
    opacity: 0.6,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 18,
  },
  contactButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  contactButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
