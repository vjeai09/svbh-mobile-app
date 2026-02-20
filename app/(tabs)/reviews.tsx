import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/colors';
import { REVIEWS } from '../../constants/data';

const REVIEW_URL = 'https://g.page/r/CZY9jEQOUmf0EBM/review';
const GOOGLE_MAPS = 'https://www.google.com/maps/place/S+V+Banquet+Halls/@17.3471833,78.564397';

function StarRow({ rating }: { rating: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2, marginBottom: 4 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Text key={i} style={{ color: i <= rating ? COLORS.gold : COLORS.card3, fontSize: 12 }}>★</Text>
      ))}
    </View>
  );
}

export default function ReviewsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>⭐</Text>
          <Text style={styles.headerTitle}>What Our Clients Say</Text>
          <Text style={styles.headerTitleTe}>మా కస్టమర్ల అనుభవాలు</Text>
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryRating}>4.9</Text>
          <View style={{ flex: 1, marginLeft: 16 }}>
            <View style={{ flexDirection: 'row', gap: 3, marginBottom: 4 }}>
              {[1,2,3,4,5].map((i) => (
                <Text key={i} style={{ color: COLORS.gold, fontSize: 18 }}>★</Text>
              ))}
            </View>
            <Text style={styles.summaryLabel}>Google Reviews</Text>
            <Text style={styles.summaryCount}>Based on 100+ reviews</Text>
          </View>
          <TouchableOpacity
            style={styles.reviewOnGoogleBtn}
            onPress={() => Linking.openURL(REVIEW_URL)}
            activeOpacity={0.85}
          >
            <Text style={styles.reviewOnGoogleText}>✍️{'\n'}Write a{'\n'}Review</Text>
          </TouchableOpacity>
        </View>

        {/* Review Cards */}
        <View style={styles.reviewsList}>
          {REVIEWS.map((review, idx) => (
            <View key={idx} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{review.avatar}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewName}>{review.name}</Text>
                  <StarRow rating={review.rating} />
                  <Text style={styles.reviewSource}>Google Review · Verified ✓</Text>
                </View>
              </View>
              <Text style={styles.reviewText}>"{review.text}"</Text>
            </View>
          ))}
        </View>

        {/* Write Review CTA */}
        <View style={styles.writeReviewCta}>
          <Text style={styles.writeReviewTitle}>Share Your Experience</Text>
          <Text style={styles.writeReviewSub}>మీ అభిప్రాయం కూడా పంచుకోండి</Text>
          <TouchableOpacity
            style={styles.writeReviewBtn}
            onPress={() => Linking.openURL(REVIEW_URL)}
            activeOpacity={0.85}
          >
            <Text style={styles.writeReviewBtnText}>✍️ Write a Google Review</Text>
          </TouchableOpacity>
        </View>

        {/* Find Us */}
        <TouchableOpacity
          style={styles.mapsBtn}
          onPress={() => Linking.openURL(GOOGLE_MAPS)}
          activeOpacity={0.85}
        >
          <Text style={styles.mapsBtnText}>📍  Mansoorabad, Hyderabad — View on Google Maps →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:           { flex: 1, backgroundColor: COLORS.bg },
  header:              { padding: 24, alignItems: 'center', paddingBottom: 0 },
  headerEmoji:         { fontSize: 40, marginBottom: 8 },
  headerTitle:         { color: COLORS.cream, fontSize: 24, fontWeight: '800', textAlign: 'center' },
  headerTitleTe:       { color: COLORS.gold, fontSize: 13, marginTop: 4, textAlign: 'center', marginBottom: 8 },

  summaryCard:         { margin: 16, backgroundColor: COLORS.card2, borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.gold3 },
  summaryRating:       { color: COLORS.gold, fontSize: 48, fontWeight: '900' },
  summaryLabel:        { color: COLORS.cream, fontSize: 14, fontWeight: '700' },
  summaryCount:        { color: COLORS.muted, fontSize: 11, marginTop: 2 },
  reviewOnGoogleBtn:   { backgroundColor: COLORS.gold, borderRadius: 12, padding: 10, alignItems: 'center' },
  reviewOnGoogleText:  { color: COLORS.card, fontSize: 10, fontWeight: '800', textAlign: 'center', lineHeight: 14 },

  reviewsList:         { paddingHorizontal: 16, gap: 12 },
  reviewCard:          { backgroundColor: COLORS.card, borderRadius: 18, padding: 18, borderWidth: 0.5, borderColor: COLORS.card3 },
  reviewHeader:        { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 },
  avatar:              { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.gold3, justifyContent: 'center', alignItems: 'center' },
  avatarText:          { color: COLORS.cream, fontSize: 18, fontWeight: '800' },
  reviewName:          { color: COLORS.cream, fontSize: 14, fontWeight: '700', marginBottom: 2 },
  reviewSource:        { color: COLORS.muted, fontSize: 10, marginTop: 2 },
  reviewText:          { color: COLORS.muted, fontSize: 13, lineHeight: 20, fontStyle: 'italic' },

  writeReviewCta:      { margin: 16, backgroundColor: COLORS.card2, borderRadius: 20, padding: 24, alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.gold3 },
  writeReviewTitle:    { color: COLORS.cream, fontSize: 18, fontWeight: '700' },
  writeReviewSub:      { color: COLORS.gold, fontSize: 12, marginTop: 4, marginBottom: 16 },
  writeReviewBtn:      { backgroundColor: COLORS.gold, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 24 },
  writeReviewBtnText:  { color: COLORS.card, fontSize: 14, fontWeight: '800' },

  mapsBtn:             { marginHorizontal: 16, marginBottom: 8, backgroundColor: COLORS.card, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16, borderWidth: 0.5, borderColor: COLORS.card3 },
  mapsBtnText:         { color: COLORS.gold, fontSize: 12, fontWeight: '600', textAlign: 'center' },
});
