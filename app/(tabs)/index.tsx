import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Linking,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, WHATSAPP_URL, CALL_URL } from '../../constants/colors';
import { SERVICES } from '../../constants/data';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();

  const handleWhatsApp = () => Linking.openURL(WHATSAPP_URL);
  const handleCall = () => Linking.openURL(CALL_URL);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── HERO ── */}
        <ImageBackground
          source={{ uri: 'https://www.svbanquethalls.com/venues.jpg' }}
          style={styles.hero}
          imageStyle={{ opacity: 0.45 }}
        >
          <LinearGradient
            colors={['rgba(26,8,8,0.2)', 'rgba(26,8,8,0.85)']}
            style={styles.heroGradient}
          >
            {/* Logo Badge */}
            <View style={styles.logoBadge}>
              <Text style={styles.logoText}>✦ SVBH ✦</Text>
            </View>

            <Text style={styles.heroTagline}>హైదరాబాద్ అత్యుత్తమ వేదిక</Text>
            <Text style={styles.heroTitle}>Celebrate Life's{'\n'}Sacred Moments</Text>
            <Text style={styles.heroSub}>S V Banquet Halls · Mansoorabad, Hyderabad</Text>

            {/* CTA Buttons */}
            <View style={styles.ctaRow}>
              <TouchableOpacity style={styles.ctaPrimary} onPress={handleWhatsApp} activeOpacity={0.85}>
                <Text style={styles.ctaPrimaryText}>💬 Book on WhatsApp</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.ctaSecondary} onPress={handleCall} activeOpacity={0.85}>
                <Text style={styles.ctaSecondaryText}>📞 Call Now</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </ImageBackground>

        {/* ── QUICK STATS ── */}
        <View style={styles.statsRow}>
          {[
            { value: '500+', label: 'Events Hosted', labelTe: 'వేడుకలు' },
            { value: '4.9★', label: 'Google Rating', labelTe: 'రేటింగ్' },
            { value: '800', label: 'Max Guests', labelTe: 'గెస్ట్స్' },
          ].map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={styles.statLabelTe}>{s.labelTe}</Text>
            </View>
          ))}
        </View>

        {/* ── SECTION: SERVICES ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Our Services</Text>
            <Text style={styles.sectionTitleTe}>మా సేవలు</Text>
          </View>
          <View style={styles.servicesGrid}>
            {SERVICES.map((s) => (
              <View key={s.id} style={styles.serviceCard}>
                <Text style={styles.serviceEmoji}>{s.icon}</Text>
                <Text style={styles.serviceName}>{s.title}</Text>
                <Text style={styles.serviceNameTe}>{s.titleTe}</Text>
                <Text style={styles.serviceDesc}>{s.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── SECTION: EXPLORE VENUES CTA ── */}
        <TouchableOpacity
          style={styles.exploreBanner}
          onPress={() => router.push('/(tabs)/venues')}
          activeOpacity={0.88}
        >
          <LinearGradient
            colors={[COLORS.gold3, COLORS.gold, COLORS.gold2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.exploreBannerGradient}
          >
            <Text style={styles.exploreBannerText}>🏛️ Explore Our Venues</Text>
            <Text style={styles.exploreBannerSub}>మా వేదికలను చూడండి  →</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* ── SECTION: EVENTS WE HOST ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Events We Host</Text>
            <Text style={styles.sectionTitleTe}>మేము నిర్వహించే కార్యక్రమాలు</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
            {[
              { e: '💍', t: 'Weddings', te: 'వివాహాలు' },
              { e: '🥂', t: 'Receptions', te: 'రిసెప్షన్లు' },
              { e: '💑', t: 'Engagements', te: 'నిశ్చితార్థాలు' },
              { e: '🎂', t: 'Birthdays', te: 'పుట్టినరోజులు' },
              { e: '💼', t: 'Corporate', te: 'కార్పొరేట్' },
              { e: '🎊', t: 'Anniversaries', te: 'వార్షికోత్సవాలు' },
            ].map((ev) => (
              <TouchableOpacity
                key={ev.t}
                style={styles.eventPill}
                onPress={() => router.push('/(tabs)/book')}
                activeOpacity={0.8}
              >
                <Text style={styles.eventEmoji}>{ev.e}</Text>
                <Text style={styles.eventLabel}>{ev.t}</Text>
                <Text style={styles.eventLabelTe}>{ev.te}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ── FOOTER CTA ── */}
        <View style={styles.footerCta}>
          <Text style={styles.footerCtaTitle}>Ready to celebrate? 🎊</Text>
          <Text style={styles.footerCtaSub}>మీ ఈవెంట్ ని బుక్ చేసుకోండి</Text>
          <TouchableOpacity style={styles.footerCtaBtn} onPress={() => router.push('/(tabs)/book')} activeOpacity={0.85}>
            <Text style={styles.footerCtaBtnText}>📋 Book Your Event</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:            { flex: 1, backgroundColor: COLORS.bg },
  hero:                 { width: '100%', height: 480 },
  heroGradient:         { flex: 1, justifyContent: 'flex-end', padding: 24, paddingBottom: 36 },
  logoBadge:            { alignSelf: 'flex-start', borderColor: COLORS.gold, borderWidth: 1, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 16 },
  logoText:             { color: COLORS.gold, fontSize: 11, fontWeight: '700', letterSpacing: 4 },
  heroTagline:          { color: COLORS.gold2, fontSize: 13, letterSpacing: 1, marginBottom: 6 },
  heroTitle:            { color: COLORS.cream, fontSize: 32, fontWeight: '800', lineHeight: 40, marginBottom: 8 },
  heroSub:              { color: COLORS.muted, fontSize: 13, marginBottom: 28 },
  ctaRow:               { flexDirection: 'row', gap: 12 },
  ctaPrimary:           { flex: 1, backgroundColor: COLORS.whatsapp, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  ctaPrimaryText:       { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  ctaSecondary:         { flex: 1, borderColor: COLORS.gold, borderWidth: 1.5, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  ctaSecondaryText:     { color: COLORS.gold, fontSize: 14, fontWeight: '700' },

  statsRow:             { flexDirection: 'row', marginHorizontal: 16, marginTop: -20, gap: 10 },
  statCard:             { flex: 1, backgroundColor: COLORS.card2, borderRadius: 16, padding: 14, alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.gold3 },
  statValue:            { color: COLORS.gold, fontSize: 20, fontWeight: '800' },
  statLabel:            { color: COLORS.cream, fontSize: 10, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  statLabelTe:          { color: COLORS.muted, fontSize: 9, marginTop: 1, textAlign: 'center' },

  section:              { marginTop: 28 },
  sectionHeader:        { paddingHorizontal: 20, marginBottom: 14 },
  sectionTitle:         { color: COLORS.cream, fontSize: 20, fontWeight: '700' },
  sectionTitleTe:       { color: COLORS.gold, fontSize: 12, letterSpacing: 0.5, marginTop: 2 },

  servicesGrid:         { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, gap: 10 },
  serviceCard:          { width: (width - 54) / 2, backgroundColor: COLORS.card, borderRadius: 16, padding: 16, borderWidth: 0.5, borderColor: COLORS.card3 },
  serviceEmoji:         { fontSize: 28, marginBottom: 8 },
  serviceName:          { color: COLORS.cream, fontSize: 14, fontWeight: '700' },
  serviceNameTe:        { color: COLORS.gold, fontSize: 10, marginTop: 2 },
  serviceDesc:          { color: COLORS.muted, fontSize: 11, marginTop: 4, lineHeight: 15 },

  exploreBanner:        { marginHorizontal: 16, marginTop: 24, borderRadius: 20, overflow: 'hidden' },
  exploreBannerGradient:{ padding: 24, alignItems: 'center' },
  exploreBannerText:    { color: COLORS.card, fontSize: 20, fontWeight: '800' },
  exploreBannerSub:     { color: COLORS.card2, fontSize: 13, marginTop: 4 },

  eventPill:            { backgroundColor: COLORS.card2, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center', minWidth: 90, borderWidth: 0.5, borderColor: COLORS.card3 },
  eventEmoji:           { fontSize: 24, marginBottom: 4 },
  eventLabel:           { color: COLORS.cream, fontSize: 11, fontWeight: '600' },
  eventLabelTe:         { color: COLORS.gold, fontSize: 9, marginTop: 2 },

  footerCta:            { margin: 16, backgroundColor: COLORS.card2, borderRadius: 20, padding: 24, alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.gold3 },
  footerCtaTitle:       { color: COLORS.cream, fontSize: 20, fontWeight: '700' },
  footerCtaSub:         { color: COLORS.gold, fontSize: 12, marginTop: 4, marginBottom: 16 },
  footerCtaBtn:         { backgroundColor: COLORS.gold, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 32 },
  footerCtaBtnText:     { color: COLORS.card, fontSize: 15, fontWeight: '800' },
});
