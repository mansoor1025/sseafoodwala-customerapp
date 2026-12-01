import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import TextField from '../components/ui/TextField';
import { StickyFooter } from '../components/ui/Layout';
import RatingStars from '../components/RatingStars';
import FeedBackTags from '../components/FeedBackTags';
import { spacing } from '../theme';

const TAGS = [
  'Fresh quality',
  'On-time delivery',
  'Polite rider',
  'Live cutting experience',
  'Packaging issue',
  'Late delivery',
];

const LABELS = ['', 'Poor', 'Not great', 'Okay', 'Good', 'Excellent'];

// No feedback endpoint yet, so Submit stays disabled.
const FeedBackScreen = () => {
  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState([]);
  const [comment, setComment] = useState('');

  const toggleTag = tag =>
    setTags(current =>
      current.includes(tag) ? current.filter(t => t !== tag) : [...current, tag],
    );

  return (
    <Screen>
      <AppHeader title="Rate your order" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Card style={styles.ratingCard}>
            <AppText variant="heading" align="center">
              How was your order?
            </AppText>
            <RatingStars value={rating} onChange={setRating} size={36} />
            <AppText variant="label" color="inkMuted" style={styles.ratingLabel}>
              {LABELS[rating] || 'Tap a star to rate'}
            </AppText>
          </Card>

          <AppText variant="subheading" style={styles.section}>
            What stood out?
          </AppText>
          <FeedBackTags tagList={TAGS} selected={tags} onToggle={toggleTag} />

          <TextField
            label="Anything else?"
            value={comment}
            onChangeText={setComment}
            placeholder="Tell us about the freshness, delivery or packaging"
            multiline
            style={styles.section}
          />
        </ScrollView>
      </KeyboardAvoidingView>
      <StickyFooter>
        <AppText variant="small" color="inkMuted" align="center" style={styles.note}>
          Feedback can't be sent from the app yet.
        </AppText>
        <Button title="Submit feedback" disabled />
      </StickyFooter>
    </Screen>
  );
};

export default FeedBackScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  ratingCard: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl },
  ratingLabel: { minHeight: 20 },
  section: { marginTop: spacing.xxl, marginBottom: spacing.md },
  note: { marginBottom: spacing.sm },
});
