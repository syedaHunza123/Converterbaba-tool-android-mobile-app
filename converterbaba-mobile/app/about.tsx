import { useRouter } from 'expo-router';
import { View, ScrollView, StyleSheet, Pressable, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function AboutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const surfaceColor = useThemeColor(
    { light: '#F2F2F7', dark: '#2C2C2E' },
    'background'
  );

  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      // Handle error silently
    });
  };

  return (
    <ThemedView style={[styles.container, { paddingTop: Math.max(insets.top, 16) }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText style={styles.headerTitle}>About</ThemedText>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* App Logo and Title */}
        <View style={styles.logoSection}>
          <ThemedText style={styles.appIcon}>📄</ThemedText>
          <ThemedText style={styles.appName}>ConverterBaba</ThemedText>
          <ThemedText style={styles.appVersion}>Version 1.0.0</ThemedText>
        </View>

        {/* Description */}
        <View style={[styles.section, { backgroundColor: surfaceColor }]}>
          <ThemedText style={styles.sectionTitle}>About ConverterBaba</ThemedText>
          <ThemedText style={styles.sectionText}>
            ConverterBaba is a comprehensive file conversion and PDF manipulation tool suite designed to simplify your document workflow. Convert between multiple file formats, compress PDFs, protect documents, and more—all for free.
          </ThemedText>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Key Features</ThemedText>
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <ThemedText style={styles.featureBullet}>✓</ThemedText>
              <ThemedText style={styles.featureText}>20+ file conversion tools</ThemedText>
            </View>
            <View style={styles.featureItem}>
              <ThemedText style={styles.featureBullet}>✓</ThemedText>
              <ThemedText style={styles.featureText}>Fast and secure processing</ThemedText>
            </View>
            <View style={styles.featureItem}>
              <ThemedText style={styles.featureBullet}>✓</ThemedText>
              <ThemedText style={styles.featureText}>100% free with no watermarks</ThemedText>
            </View>
            <View style={styles.featureItem}>
              <ThemedText style={styles.featureBullet}>✓</ThemedText>
              <ThemedText style={styles.featureText}>Dark mode support</ThemedText>
            </View>
            <View style={styles.featureItem}>
              <ThemedText style={styles.featureBullet}>✓</ThemedText>
              <ThemedText style={styles.featureText}>Conversion history tracking</ThemedText>
            </View>
          </View>
        </View>

        {/* How It Works */}
        <View style={[styles.section, { backgroundColor: surfaceColor }]}>
          <ThemedText style={styles.sectionTitle}>How It Works</ThemedText>
          <View style={styles.stepContainer}>
            <View style={styles.step}>
              <View style={[styles.stepCircle, { backgroundColor: tintColor }]}>
                <ThemedText style={styles.stepNumber}>1</ThemedText>
              </View>
              <View style={styles.stepContent}>
                <ThemedText style={styles.stepTitle}>Select Tool</ThemedText>
                <ThemedText style={styles.stepDescription}>
                  Choose the conversion tool you need from our collection
                </ThemedText>
              </View>
            </View>
            <View style={styles.step}>
              <View style={[styles.stepCircle, { backgroundColor: tintColor }]}>
                <ThemedText style={styles.stepNumber}>2</ThemedText>
              </View>
              <View style={styles.stepContent}>
                <ThemedText style={styles.stepTitle}>Upload File</ThemedText>
                <ThemedText style={styles.stepDescription}>
                  Select your file to convert
                </ThemedText>
              </View>
            </View>
            <View style={styles.step}>
              <View style={[styles.stepCircle, { backgroundColor: tintColor }]}>
                <ThemedText style={styles.stepNumber}>3</ThemedText>
              </View>
              <View style={styles.stepContent}>
                <ThemedText style={styles.stepTitle}>Download</ThemedText>
                <ThemedText style={styles.stepDescription}>
                  Get your converted file instantly
                </ThemedText>
              </View>
            </View>
          </View>
        </View>

        {/* Security & Privacy */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>🔒 Security & Privacy</ThemedText>
          <ThemedText style={styles.sectionText}>
            Your files are processed securely using industry-standard encryption. All files are automatically deleted from our servers within 1 hour of processing. We never store, view, or share your documents with third parties.
          </ThemedText>
        </View>

        {/* Links */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Links</ThemedText>
          <Pressable
            onPress={() => handleOpenLink('https://converterbaba.com/privacy')}
            style={[styles.linkButton, { backgroundColor: surfaceColor }]}
          >
            <ThemedText style={[styles.linkText, { color: tintColor }]}>
              Privacy Policy
            </ThemedText>
          </Pressable>
          <Pressable
            onPress={() => handleOpenLink('https://converterbaba.com/terms')}
            style={[styles.linkButton, { backgroundColor: surfaceColor }]}
          >
            <ThemedText style={[styles.linkText, { color: tintColor }]}>
              Terms of Service
            </ThemedText>
          </Pressable>
          <Pressable
            onPress={() => handleOpenLink('https://converterbaba.com/contact')}
            style={[styles.linkButton, { backgroundColor: surfaceColor }]}
          >
            <ThemedText style={[styles.linkText, { color: tintColor }]}>
              Contact Us
            </ThemedText>
          </Pressable>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <ThemedText style={styles.footerText}>
            Made with ❤️ by ConverterBaba Team
          </ThemedText>
          <ThemedText style={styles.copyrightText}>
            © 2024 ConverterBaba. All rights reserved.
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
  logoSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  appIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    opacity: 0.6,
  },
  section: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.8,
  },
  featureList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  featureBullet: {
    fontSize: 16,
    fontWeight: '600',
    color: '#34C759',
    width: 24,
  },
  featureText: {
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  stepContainer: {
    gap: 16,
  },
  step: {
    flexDirection: 'row',
    gap: 12,
  },
  stepCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  stepContent: {
    flex: 1,
    justifyContent: 'center',
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 12,
    opacity: 0.6,
    lineHeight: 16,
  },
  linkButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 32,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  copyrightText: {
    fontSize: 12,
    opacity: 0.6,
  },
});
