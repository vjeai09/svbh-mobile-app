import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { COLORS, WHATSAPP_URL } from '../../constants/colors';
import { VENUES } from '../../constants/data';

const { width } = Dimensions.get('window');

export default function VenuesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Our Venues</Text>
          <Text style={styles.headerTitleTe}>మా వేదికలు</Text>
          <Text style={styles.headerSub}>Spaces crafted for every celebration</Text>
        </View>

        {/* Venue Cards */}
        {VENUES.map((venue, idx) => (
          <View key={venue.id} style={styles.venueCard}>
            {/* Image */}
            <View style={styles.imageContainer}>
              <Image source={{ uri: venue.image }} style={styles.venueImage} resizeMode="cover" />
              <LinearGradient
                colors={['transparent', 'rgba(26,8,8,0.95)']}
                style={styles.imageOverlay}
              />
              {/* Tag badge */}
              <View style={styles.tagBadge}>
                <Text style={styles.tagText}>{venue.tag}</Text>
              </View>
              {/* Venue number */}
              <View style={styles.venueNumber}>
                <Text style={styles.venueNumberText}>{String(idx + 1).padStart(2, '0')}</Text>
              </View>
            </View>

            {/* Content */}
            <View style={styles.venueContent}>
              <Text style={styles.venueName}>{venue.name}</Text>
              <Text style={styles.venueNameTe}>{venue.nameTe}</Text>

              {/* Capacity & Area pills */}
              <View style={styles.metaRow}>
                <View style={styles.metaPill}>
                  <Text style={styles.metaIcon}>👥</Text>
                  <Text style={styles.metaText}>{venue.capacity}</Text>
                </View>
                <View style={styles.metaPill}>
                  <Text style={styles.metaIcon}>📐</Text>
                  <Text style={styles.metaText}>{venue.area}</Text>
                </View>
              </View>

              {/* Features */}
              <View style={styles.featuresWrap}>
                {venue.features.map((f, i) => (
                  <View key={i} style={styles.featurePill}>
                    <Text style={styles.featureDot}>✦</Text>
                    <Text style={styles.featureText}>{f}</Text>
                  </View>
                ))}
              </View>

              {/* Telugu features */}
              <View style={[styles.featuresWrap, { marginTop: 0 }]}>
                {venue.featuresTe.map((f, i) => (
                  <View key={i} style={[styles.featurePill, { backgroundColor: 'rgba(212,175,55,0.08)', borderColor: COLORS.gold3 }]}>
                    <Text style={[styles.featureText, { color: COLORS.gold2 }]}>{f}</Text>
                  </View>
                ))}
              </View>

              {/* Actions */}
              <View style={styles.venueActions}>
                <TouchableOpacity
                  style={styles.bookBtn}
                  onPress={() => Linking.openURL(`${WHATSAPP_URL}?text=Hi! I'm interested in booking ${venue.name} for an event.`)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.bookBtnText}>💬 Book This Venue</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.inquireBtn}
                  onPress={() => router.push('/(tabs)/book')}
                  activeOpacity={0.85}
                >
                  <Text style={styles.inquireBtnText}>📋 Enquire</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* Bottom info */}
        <View style={styles.bottomInfo}>
          <Text style={styles.bottomInfoIcon}>🏛️</Text>
          <Text style={styles.bottomInfoTitle}>Need a custom setup?</Text>
          <Text style={styles.bottomInfoSub}>మీ ఇష్టానుసారం ఏర్పాట్లు చేస్తాము</Text>
          <TouchableOpacity
            style={styles.customBtn}
            onPress={() => Linking.openURL(WHATSAPP_URL)}
            activeOpacity={0.85}
          >
            <Text style={styles.customBtnText}>💬 Talk to Us</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:         { flex: 1, backgroundColor: COLORS.bg },
  header:            { padding: 24, paddingBottom: 8 },
  headerTitle:       { color: COLORS.cream, fontSize: 28, fontWeight: '800' },
  headerTitleTe:     { color: COLORS.gold, fontSize: 14, letterSpacing: 0.5, marginTop: 2 },
  headerSub:         { color: COLORS.muted, fontSize: 13, marginTop: 6 },

  venueCard:         { marginHorizontal: 16, marginTop: 20, backgroundColor: COLORS.card, borderRadius: 24, overflow: 'hidden', borderWidth: 0.5, borderColor: COLORS.card3 },
  imageContainer:    { position: 'relative' },
  venueImage:        { width: '100%', height: 220 },
  imageOverlay:      { position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 },
  tagBadge:          { position: 'absolute', top: 14, left: 14, backgroundColor: 'rgba(26,8,8,0.85)', borderColor: COLORS.gold, borderWidth: 1, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  tagText:           { color: COLORS.gold, fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  venueNumber:       { position: 'absolute', top: 14, right: 14 },
  venueNumberText:   { color: COLORS.gold2, fontSize: 28, fontWeight: '900', opacity: 0.6 },
  venueContent:      { padding: 20 },
  venueName:         { color: COLORS.cream, fontSize: 22, fontWeight: '800' },
  venueNameTe:       { color: COLORS.gold, fontSize: 13, marginTop: 2 },
  metaRow:           { flexDirection: 'row', gap: 10, marginTop: 12, marginBottom: 12 },
  metaPill:          { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card2, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6, gap: 6 },
  metaIcon:          { fontSize: 13 },
  metaText:          { color: COLORS.cream, fontSize: 12, fontWeight: '600' },
  featuresWrap:      { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
  featurePill:       { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card3, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, gap: 4, borderWidth: 0.5, borderColor: COLORS.card3 },
  featureDot:        { color: COLORS.gold3, fontSize: 8 },
  featureText:       { color: COLORS.cream, fontSize: 11 },
  venueActions:      { flexDirection: 'row', gap: 10, marginTop: 16 },
  bookBtn:           { flex: 1, backgroundColor: '#25D366', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  bookBtnText:       { color: COLORS.white, fontSize: 13, fontWeight: '700' },
  inquireBtn:        { flex: 1, borderColor: COLORS.gold, borderWidth: 1.5, borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  inquireBtnText:    { color: COLORS.gold, fontSize: 13, fontWeight: '700' },

  bottomInfo:        { margin: 16, backgroundColor: COLORS.card2, borderRadius: 20, padding: 24, alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.gold3 },
  bottomInfoIcon:    { fontSize: 36, marginBottom: 8 },
  bottomInfoTitle:   { color: COLORS.cream, fontSize: 17, fontWeight: '700' },
  bottomInfoSub:     { color: COLORS.gold, fontSize: 12, marginTop: 4, marginBottom: 16 },
  customBtn:         { backgroundColor: COLORS.gold, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 28 },
  customBtnText:     { color: COLORS.card, fontSize: 14, fontWeight: '800' },
});
