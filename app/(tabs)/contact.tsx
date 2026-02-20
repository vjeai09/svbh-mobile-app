import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, PHONE, WHATSAPP_URL, CALL_URL, MAPS_URL, INSTAGRAM, FACEBOOK, WEBSITE_URL } from '../../constants/colors';

type ContactCardProps = {
  emoji: string;
  title: string;
  titleTe: string;
  value: string;
  sub: string;
  onPress: () => void;
  accent?: string;
};

function ContactCard({ emoji, title, titleTe, value, sub, onPress, accent }: ContactCardProps) {
  return (
    <TouchableOpacity style={styles.contactCard} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.contactIcon, { backgroundColor: accent ? `${accent}22` : COLORS.card3 }]}>
        <Text style={styles.contactEmoji}>{emoji}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.contactTitle}>{title}</Text>
        <Text style={styles.contactTitleTe}>{titleTe}</Text>
        <Text style={[styles.contactValue, accent ? { color: accent } : {}]}>{value}</Text>
        <Text style={styles.contactSub}>{sub}</Text>
      </View>
      <Text style={[styles.arrow, accent ? { color: accent } : {}]}>›</Text>
    </TouchableOpacity>
  );
}

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Hero Banner */}
        <LinearGradient
          colors={[COLORS.card2, COLORS.card, COLORS.bg]}
          style={styles.heroBanner}
        >
          <Text style={styles.heroTitle}>మాతో సంప్రదించండి</Text>
          <Text style={styles.heroSub}>Get In Touch</Text>
          <Text style={styles.heroDesc}>
            We're available 24/7 to help you plan the perfect celebration.{'\n'}
            మేము మీ కోసం ఎల్లప్పుడూ అందుబాటులో ఉన్నాము.
          </Text>
        </LinearGradient>

        {/* Contact Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reach Us</Text>

          <ContactCard
            emoji="📞"
            title="Call Us"
            titleTe="ఫోన్ చేయండి"
            value={PHONE}
            sub="Available 24/7 · 24/7 అందుబాటులో"
            accent="#4CAF50"
            onPress={() => Linking.openURL(CALL_URL)}
          />

          <ContactCard
            emoji="💬"
            title="WhatsApp"
            titleTe="WhatsApp మెసేజ్"
            value="Quick Response · తక్షణ సమాధానం"
            sub="Message us anytime"
            accent="#25D366"
            onPress={() => Linking.openURL(WHATSAPP_URL)}
          />

          <ContactCard
            emoji="📍"
            title="Visit Us"
            titleTe="మాను సందర్శించండి"
            value="Mansoorabad, Hyderabad"
            sub="Telangana — Get Directions →"
            accent={COLORS.gold}
            onPress={() => Linking.openURL(MAPS_URL)}
          />
        </View>

        {/* Hours Card */}
        <View style={styles.hoursCard}>
          <Text style={styles.hoursTitle}>🕐 Working Hours · పని సమయాలు</Text>
          {[
            { day: 'Monday – Friday', hours: '9:00 AM – 9:00 PM' },
            { day: 'Saturday – Sunday', hours: '7:00 AM – 11:00 PM' },
            { day: 'Enquiries & Support', hours: '24 / 7' },
          ].map((h) => (
            <View key={h.day} style={styles.hoursRow}>
              <Text style={styles.hoursDay}>{h.day}</Text>
              <Text style={styles.hoursTime}>{h.hours}</Text>
            </View>
          ))}
        </View>

        {/* Social Media */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Follow Us · మాను ఫాలో చేయండి</Text>
          <View style={styles.socialRow}>
            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: '#E1306C22', borderColor: '#E1306C55' }]}
              onPress={() => Linking.openURL(INSTAGRAM)} activeOpacity={0.8}>
              <Text style={styles.socialEmoji}>📸</Text>
              <Text style={[styles.socialLabel, { color: '#E1306C' }]}>Instagram</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: '#1877F222', borderColor: '#1877F255' }]}
              onPress={() => Linking.openURL(FACEBOOK)} activeOpacity={0.8}>
              <Text style={styles.socialEmoji}>👍</Text>
              <Text style={[styles.socialLabel, { color: '#1877F2' }]}>Facebook</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: '#D4AF3722', borderColor: COLORS.gold3 }]}
              onPress={() => Linking.openURL(WEBSITE_URL)} activeOpacity={0.8}>
              <Text style={styles.socialEmoji}>🌐</Text>
              <Text style={[styles.socialLabel, { color: COLORS.gold }]}>Website</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Call floating button */}
        <TouchableOpacity style={styles.bigCallBtn} onPress={() => Linking.openURL(CALL_URL)} activeOpacity={0.85}>
          <LinearGradient
            colors={[COLORS.gold3, COLORS.gold, COLORS.gold2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bigCallGradient}
          >
            <Text style={styles.bigCallText}>📞  Call Now · +91 63053 33751</Text>
            <Text style={styles.bigCallSub}>ఇప్పుడే ఫోన్ చేయండి</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Address block */}
        <View style={styles.addressCard}>
          <Text style={styles.addressIcon}>🏛️</Text>
          <Text style={styles.addressName}>S V Banquet Halls</Text>
          <Text style={styles.addressLine}>Mansoorabad, Hyderabad</Text>
          <Text style={styles.addressLine}>Telangana, India</Text>
          <TouchableOpacity onPress={() => Linking.openURL(MAPS_URL)} style={styles.dirBtn}>
            <Text style={styles.dirBtnText}>🗺️ Get Directions</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: COLORS.bg },

  heroBanner:       { padding: 28, paddingBottom: 20 },
  heroTitle:        { color: COLORS.gold, fontSize: 22, fontWeight: '800' },
  heroSub:          { color: COLORS.cream, fontSize: 18, fontWeight: '700', marginTop: 2, marginBottom: 10 },
  heroDesc:         { color: COLORS.muted, fontSize: 13, lineHeight: 20 },

  section:          { marginTop: 4, paddingHorizontal: 16, marginBottom: 4 },
  sectionTitle:     { color: COLORS.cream, fontSize: 16, fontWeight: '700', marginBottom: 10, marginTop: 8 },

  contactCard:      { backgroundColor: COLORS.card, borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 10, borderWidth: 0.5, borderColor: COLORS.card3 },
  contactIcon:      { width: 52, height: 52, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  contactEmoji:     { fontSize: 22 },
  contactTitle:     { color: COLORS.cream, fontSize: 14, fontWeight: '700' },
  contactTitleTe:   { color: COLORS.gold, fontSize: 10, marginTop: 1 },
  contactValue:     { color: COLORS.cream, fontSize: 13, fontWeight: '600', marginTop: 4 },
  contactSub:       { color: COLORS.muted, fontSize: 11, marginTop: 2 },
  arrow:            { color: COLORS.muted, fontSize: 24, fontWeight: '300' },

  hoursCard:        { marginHorizontal: 16, marginVertical: 8, backgroundColor: COLORS.card, borderRadius: 18, padding: 18, borderWidth: 0.5, borderColor: COLORS.card3 },
  hoursTitle:       { color: COLORS.gold, fontSize: 13, fontWeight: '700', marginBottom: 12, letterSpacing: 0.5 },
  hoursRow:         { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  hoursDay:         { color: COLORS.muted, fontSize: 12 },
  hoursTime:        { color: COLORS.cream, fontSize: 12, fontWeight: '600' },

  socialRow:        { flexDirection: 'row', gap: 10 },
  socialBtn:        { flex: 1, borderRadius: 14, paddingVertical: 14, alignItems: 'center', borderWidth: 1 },
  socialEmoji:      { fontSize: 22, marginBottom: 4 },
  socialLabel:      { fontSize: 10, fontWeight: '700' },

  bigCallBtn:       { marginHorizontal: 16, marginTop: 20, borderRadius: 18, overflow: 'hidden' },
  bigCallGradient:  { paddingVertical: 18, alignItems: 'center' },
  bigCallText:      { color: COLORS.card, fontSize: 16, fontWeight: '800' },
  bigCallSub:       { color: COLORS.card2, fontSize: 12, marginTop: 3 },

  addressCard:      { margin: 16, backgroundColor: COLORS.card2, borderRadius: 20, padding: 24, alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.gold3 },
  addressIcon:      { fontSize: 36, marginBottom: 10 },
  addressName:      { color: COLORS.cream, fontSize: 18, fontWeight: '800' },
  addressLine:      { color: COLORS.muted, fontSize: 13, marginTop: 3 },
  dirBtn:           { marginTop: 16, backgroundColor: COLORS.gold, borderRadius: 12, paddingVertical: 11, paddingHorizontal: 24 },
  dirBtnText:       { color: COLORS.card, fontSize: 13, fontWeight: '800' },
});
