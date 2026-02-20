import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Linking,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, WHATSAPP_URL, CALL_URL } from '../../constants/colors';
import { VENUES, EVENTS } from '../../constants/data';

export default function BookScreen() {
  const [name, setName]         = useState('');
  const [phone, setPhone]       = useState('');
  const [guests, setGuests]     = useState('');
  const [date, setDate]         = useState('');
  const [selectedEvent, setSelectedEvent] = useState('');
  const [selectedVenue, setSelectedVenue] = useState('');
  const [notes, setNotes]       = useState('');
  const [submitted, setSubmitted] = useState(false);

  const sendToWhatsApp = () => {
    if (!name.trim() || !phone.trim() || !date.trim() || !selectedEvent) {
      Alert.alert('Missing Details', 'Please fill in Name, Phone, Date and Event Type to continue.');
      return;
    }

    const venueName = selectedVenue
      ? VENUES.find((v) => v.id === selectedVenue)?.name || selectedVenue
      : 'Any Available Venue';

    const message = [
      `✨ *New Event Enquiry — SV Banquet Halls*`,
      ``,
      `👤 *Name:* ${name}`,
      `📱 *Phone:* ${phone}`,
      `🎉 *Event:* ${selectedEvent}`,
      `📅 *Date:* ${date}`,
      `👥 *Guests:* ${guests || 'Not specified'}`,
      `🏛️ *Venue Preference:* ${venueName}`,
      notes ? `📝 *Notes:* ${notes}` : '',
      ``,
      `_Sent from SVBH Mobile App_`,
    ].filter(Boolean).join('\n');

    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
    Linking.openURL(url);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.successContainer}>
          <Text style={styles.successEmoji}>🎊</Text>
          <Text style={styles.successTitle}>Enquiry Sent!</Text>
          <Text style={styles.successSub}>మీ వివరాలు WhatsApp కి పంపబడ్డాయి</Text>
          <Text style={styles.successDesc}>
            Our team will contact you on WhatsApp within few hours to confirm your booking.
          </Text>
          <TouchableOpacity style={styles.newEnquiryBtn} onPress={() => {
            setSubmitted(false);
            setName(''); setPhone(''); setDate(''); setGuests('');
            setSelectedEvent(''); setSelectedVenue(''); setNotes('');
          }}>
            <Text style={styles.newEnquiryBtnText}>+ New Enquiry</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.callBtn} onPress={() => Linking.openURL(CALL_URL)}>
            <Text style={styles.callBtnText}>📞 Call Us Directly</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
          {/* Header */}
          <LinearGradient
            colors={[COLORS.card2, COLORS.bg]}
            style={styles.header}
          >
            <Text style={styles.headerEmoji}>📋</Text>
            <Text style={styles.headerTitle}>Book Your Event</Text>
            <Text style={styles.headerTitleTe}>మీ వేడుకను బుక్ చేసుకోండి</Text>
            <Text style={styles.headerSub}>Fill the form below and we'll reach you on WhatsApp</Text>
          </LinearGradient>

          <View style={styles.form}>
            {/* Name */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Your Name  <Text style={styles.fieldLabelTe}>మీ పేరు</Text></Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Ravi Kumar"
                placeholderTextColor={COLORS.muted}
                value={name}
                onChangeText={setName}
              />
            </View>

            {/* Phone */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Phone Number  <Text style={styles.fieldLabelTe}>ఫోన్ నంబర్</Text></Text>
              <TextInput
                style={styles.input}
                placeholder="+91 98765 43210"
                placeholderTextColor={COLORS.muted}
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            {/* Event Date */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Event Date  <Text style={styles.fieldLabelTe}>వేడుక తేదీ</Text></Text>
              <TextInput
                style={styles.input}
                placeholder="DD / MM / YYYY"
                placeholderTextColor={COLORS.muted}
                value={date}
                onChangeText={setDate}
              />
            </View>

            {/* Expected Guests */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Expected Guests  <Text style={styles.fieldLabelTe}>గెస్ట్స్ సంఖ్య</Text></Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 300"
                placeholderTextColor={COLORS.muted}
                keyboardType="numeric"
                value={guests}
                onChangeText={setGuests}
              />
            </View>

            {/* Event Type */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Event Type  <Text style={styles.fieldLabelTe}>కార్యక్రమం రకం</Text></Text>
              <View style={styles.pillGrid}>
                {EVENTS.map((ev) => (
                  <TouchableOpacity
                    key={ev.label}
                    style={[styles.pill, selectedEvent === ev.label && styles.pillSelected]}
                    onPress={() => setSelectedEvent(ev.label)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.pillEmoji}>{ev.emoji}</Text>
                    <Text style={[styles.pillText, selectedEvent === ev.label && styles.pillTextSelected]}>
                      {ev.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Venue Preference */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Venue Preference  <Text style={styles.fieldLabelTe}>వేదిక ఎంపిక</Text></Text>
              <View style={styles.pillGrid}>
                {[{ id: '', name: 'Any Venue', nameTe: 'ఏదైనా' }, ...VENUES].map((v) => (
                  <TouchableOpacity
                    key={v.id}
                    style={[styles.pill, selectedVenue === v.id && styles.pillSelected]}
                    onPress={() => setSelectedVenue(v.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.pillText, selectedVenue === v.id && styles.pillTextSelected]}>
                      {v.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Notes */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Additional Notes  <Text style={styles.fieldLabelTe}>అదనపు వివరాలు</Text></Text>
              <TextInput
                style={[styles.input, { height: 90, textAlignVertical: 'top', paddingTop: 14 }]}
                placeholder="Any special requirements, decoration preferences, menu choices..."
                placeholderTextColor={COLORS.muted}
                multiline
                value={notes}
                onChangeText={setNotes}
              />
            </View>

            {/* Submit */}
            <TouchableOpacity style={styles.submitBtn} onPress={sendToWhatsApp} activeOpacity={0.85}>
              <Text style={styles.submitBtnText}>💬 Send Enquiry on WhatsApp</Text>
              <Text style={styles.submitBtnSub}>WhatsApp లో వివరాలు పంపండి</Text>
            </TouchableOpacity>

            {/* Or Call */}
            <View style={styles.orRow}>
              <View style={styles.divider} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.divider} />
            </View>
            <TouchableOpacity style={styles.callDirectBtn} onPress={() => Linking.openURL(CALL_URL)} activeOpacity={0.85}>
              <Text style={styles.callDirectBtnText}>📞 Call Us Directly · +91 63053 33751</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:         { flex: 1, backgroundColor: COLORS.bg },
  header:            { padding: 28, paddingBottom: 20, alignItems: 'center' },
  headerEmoji:       { fontSize: 40, marginBottom: 8 },
  headerTitle:       { color: COLORS.cream, fontSize: 24, fontWeight: '800', textAlign: 'center' },
  headerTitleTe:     { color: COLORS.gold, fontSize: 13, marginTop: 4, textAlign: 'center' },
  headerSub:         { color: COLORS.muted, fontSize: 12, marginTop: 6, textAlign: 'center' },

  form:              { paddingHorizontal: 16 },
  fieldGroup:        { marginBottom: 20 },
  fieldLabel:        { color: COLORS.cream, fontSize: 13, fontWeight: '700', marginBottom: 8, letterSpacing: 0.3 },
  fieldLabelTe:      { color: COLORS.gold, fontSize: 11, fontWeight: '400' },
  input:             { backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.card3, color: COLORS.cream, fontSize: 15, paddingHorizontal: 16, paddingVertical: 13 },

  pillGrid:          { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill:              { backgroundColor: COLORS.card, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 9, borderWidth: 1, borderColor: COLORS.card3, flexDirection: 'row', alignItems: 'center', gap: 5 },
  pillSelected:      { backgroundColor: 'rgba(212,175,55,0.18)', borderColor: COLORS.gold },
  pillEmoji:         { fontSize: 14 },
  pillText:          { color: COLORS.muted, fontSize: 12, fontWeight: '600' },
  pillTextSelected:  { color: COLORS.gold, fontWeight: '700' },

  submitBtn:         { backgroundColor: '#25D366', borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  submitBtnText:     { color: COLORS.white, fontSize: 15, fontWeight: '800' },
  submitBtnSub:      { color: 'rgba(255,255,255,0.75)', fontSize: 11, marginTop: 3 },

  orRow:             { flexDirection: 'row', alignItems: 'center', marginVertical: 16, gap: 10 },
  divider:           { flex: 1, height: 1, backgroundColor: COLORS.card3 },
  orText:            { color: COLORS.muted, fontSize: 12 },
  callDirectBtn:     { borderColor: COLORS.gold, borderWidth: 1.5, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  callDirectBtnText: { color: COLORS.gold, fontSize: 13, fontWeight: '700' },

  // Success state
  successContainer:  { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  successEmoji:      { fontSize: 72, marginBottom: 16 },
  successTitle:      { color: COLORS.cream, fontSize: 28, fontWeight: '800' },
  successSub:        { color: COLORS.gold, fontSize: 13, marginTop: 4, marginBottom: 16 },
  successDesc:       { color: COLORS.muted, fontSize: 14, textAlign: 'center', lineHeight: 21, marginBottom: 28 },
  newEnquiryBtn:     { backgroundColor: COLORS.gold, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 32, marginBottom: 12 },
  newEnquiryBtnText: { color: COLORS.card, fontSize: 15, fontWeight: '800' },
  callBtn:           { borderColor: COLORS.gold, borderWidth: 1.5, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 32 },
  callBtnText:       { color: COLORS.gold, fontSize: 14, fontWeight: '700' },
});
