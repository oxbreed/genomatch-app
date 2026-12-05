import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { GenoPremiumChrome, GenoGlassSurface } from '../src/brand/graphics';
import GenoFormCard from '../src/components/shell/GenoFormCard';
import { COLORS, GLASS, RADIUS, SHADOWS } from '../src/theme';
import GenotypePreferencePicker from '../src/components/auth/GenotypePreferencePicker';
import { GENOTYPE_IDS, preferredGenotypesForStorage } from '../src/lib/genotypePreferences';
import type { Genotype } from '../src/types/database';
import KnowYourGenotype from './KnowYourGenotype';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import AvatarPhotoPicker from '../src/components/AvatarPhotoPicker';

const STEPS = ['Basic Info', 'About You', 'Your Goal', 'Preferences'];
const TOTAL_STEPS = STEPS.length;

const INTERESTS = [
  'Music',
  'Travel',
  'Fitness',
  'Food',
  'Reading',
  'Movies',
  'Fashion',
  'Tech',
  'Sports',
  'Art',
  'Gaming',
  'Nature',
];

const GENDERS = ['Male', 'Female', 'Other'] as const;

import { gradientFromId } from '../src/lib/profileMapper';
import {
  detectDeviceCity,
  getDeviceLocation,
  saveProfileLocation,
  type DeviceLocation,
} from '../src/lib/location';
import { pickAndUploadProfilePhoto } from '../src/lib/photoUpload';
import { getCurrentProfile } from '../src/lib/profiles';
import { supabase } from '../src/lib/supabase';
import {
  ageFromDateOfBirth,
  dateOfBirthFromParts,
  isAdultDateOfBirth,
} from '../src/lib/validation';

type IonName = ComponentProps<typeof Ionicons>['name'];

const RELATIONSHIP_GOALS: {
  id: string;
  title: string;
  icon: IonName;
  description: string;
}[] = [
  {
    id: 'serious',
    title: 'Serious Relationship',
    icon: 'heart',
    description: 'Ready to build something real with someone who shares your values.',
  },
  {
    id: 'marriage',
    title: 'Marriage',
    icon: 'infinite',
    description: 'Looking for a lifelong partner and a future built together.',
  },
  {
    id: 'friendship',
    title: 'Friendship',
    icon: 'people',
    description: 'Open to meaningful connections that may grow into more over time.',
  },
];

type Gender = (typeof GENDERS)[number];

export default function ProfileSetup({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [displayName, setDisplayName] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [gender, setGender] = useState<Gender | ''>('');
  const [city, setCity] = useState('');
  const [deviceLocation, setDeviceLocation] = useState<DeviceLocation | null>(null);
  const [cityLoading, setCityLoading] = useState(true);
  const [locationDenied, setLocationDenied] = useState(false);
  const [bio, setBio] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [relationshipGoal, setRelationshipGoal] = useState('');
  const [preferredGenotypes, setPreferredGenotypes] = useState<Genotype[]>([...GENOTYPE_IDS]);
  const [showEducation, setShowEducation] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarGradient, setAvatarGradient] = useState<[string, string]>([COLORS.brandBlack, COLORS.gold]);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const dateOfBirth = dateOfBirthFromParts(birthDay, birthMonth, birthYear);
  const profileAge = ageFromDateOfBirth(dateOfBirth);

  const progressAnim = useRef(new Animated.Value(1 / TOTAL_STEPS)).current;
  const contentOpacity = useRef(new Animated.Value(1)).current;
  const contentTranslateX = useRef(new Animated.Value(0)).current;
  const ctaScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (step + 1) / TOTAL_STEPS,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [progressAnim, step]);

  useEffect(() => {
    (async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user?.id) {
        setAvatarGradient(gradientFromId(session.user.id));
      }
    })();
  }, []);

  const refreshCityFromDevice = async () => {
    setCityLoading(true);
    setError('');
    try {
      const detected = await detectDeviceCity();
      if (detected.city) {
        setCity(detected.city);
      }
      if (
        detected.city &&
        detected.latitude != null &&
        detected.longitude != null
      ) {
        setDeviceLocation({
          city: detected.city,
          country: detected.country,
          latitude: detected.latitude,
          longitude: detected.longitude,
        });
      } else {
        setDeviceLocation(null);
      }
      setLocationDenied(detected.permissionDenied);
      if (detected.permissionDenied && !detected.city) {
        setError('Location access is off. Enter your city manually or enable location in Settings.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not detect your city.');
    } finally {
      setCityLoading(false);
    }
  };

  useEffect(() => {
    void refreshCityFromDevice();
  }, []);

  const animateStepChange = (nextStep: number, direction: 'forward' | 'back') => {
    const exitX = direction === 'forward' ? -24 : 24;
    const enterX = direction === 'forward' ? 24 : -24;

    Animated.parallel([
      Animated.timing(contentOpacity, {
        toValue: 0,
        duration: 160,
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslateX, {
        toValue: exitX,
        duration: 160,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setStep(nextStep);
      contentTranslateX.setValue(enterX);
      Animated.parallel([
        Animated.timing(contentOpacity, {
          toValue: 1,
          duration: 280,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(contentTranslateX, {
          toValue: 0,
          duration: 280,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const validateStep = (): string | null => {
    if (step === 0) {
      if (!displayName.trim()) return 'Please enter your display name.';
      if (!dateOfBirth || !isAdultDateOfBirth(dateOfBirth)) {
        return 'Enter your real birthday. You must be at least 18 years old.';
      }
      if (!gender) return 'Please select your gender.';
      if (!city.trim()) {
        return locationDenied
          ? 'Please enter your city or enable location access.'
          : 'Please wait for your city to be detected, or enter it manually.';
      }
    }
    if (step === 1) {
      if (bio.trim().length < 20) return 'Tell us a bit more — bio must be at least 20 characters.';
      if (interests.length < 2) return 'Pick at least 2 interests.';
    }
    if (step === 2) {
      if (!relationshipGoal) return 'Please select your relationship goal.';
    }
    if (step === 3 && preferredGenotypes.length === 0) {
      return 'Choose at least one genotype you would like to meet.';
    }
    return null;
  };

  const handlePhotoUpload = async () => {
    setUploadingPhoto(true);
    setError('');
    try {
      const url = await pickAndUploadProfilePhoto();
      if (url) setAvatarUrl(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Photo upload failed');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleNext = async () => {
    const validationError = validateStep();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');

    if (step < TOTAL_STEPS - 1) {
      animateStepChange(step + 1, 'forward');
      return;
    }

    setSaving(true);
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const user = session?.user;

      if (!user) {
        throw new Error('You must be signed in to complete your profile.');
      }

      if (!dateOfBirth) {
        throw new Error('Enter your real birthday. You must be at least 18 years old.');
      }
      const profilePayload = {
        display_name: displayName.trim(),
        city: city.trim(),
        bio: bio.trim(),
        date_of_birth: dateOfBirth,
        gender,
        interests,
        relationship_goal: relationshipGoal,
        preferred_genotypes: preferredGenotypesForStorage(preferredGenotypes),
        onboarding_completed: true,
        ...(avatarUrl ? { avatar_url: avatarUrl } : {}),
      };

      const existing = await getCurrentProfile();
      const saveResult = existing
        ? await supabase
            .from('profiles')
            .update(profilePayload)
            .eq('id', user.id)
            .select('id, display_name, onboarding_completed')
            .single()
        : await supabase
            .from('profiles')
            .insert({
              id: user.id,
              email: user.email ?? null,
              ...profilePayload,
            })
            .select('id, display_name, onboarding_completed')
            .single();

      console.log('[ProfileSetup] save result', saveResult.data, saveResult.error);

      if (saveResult.error) {
        throw saveResult.error;
      }

      if (!saveResult.data?.onboarding_completed) {
        throw new Error('Profile saved but onboarding flag was not set. Please try again.');
      }

      const locationToSave =
        deviceLocation ??
        (await getDeviceLocation()) ??
        null;

      if (locationToSave) {
        await saveProfileLocation({
          ...locationToSave,
          city: city.trim() || locationToSave.city,
        });
      }

      const { error: metaError } = await supabase.auth.updateUser({
        data: {
          gender,
          interests,
          relationship_goal: relationshipGoal,
        },
      });

      if (metaError) {
        throw metaError;
      }

      onComplete();
    } catch (err) {
      const rawMessage =
        err instanceof Error ? err.message : 'Could not save your profile. Please try again.';
      const message = rawMessage.includes('MINIMUM_AGE_18')
        ? 'You must be at least 18 years old to use GenoMatch.'
        : rawMessage;
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    if (step === 0) return;
    setError('');
    animateStepChange(step - 1, 'back');
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepHeading}>Let's get to know you</Text>
            <Text style={styles.stepSubheading}>Basic details help us personalize your matches.</Text>

            <View style={styles.photoSection}>
              <AvatarPhotoPicker
                name={displayName.trim() || 'You'}
                gradient={avatarGradient}
                avatarUrl={avatarUrl}
                size={96}
                uploading={uploadingPhoto}
                onPress={handlePhotoUpload}
              />
              <Text style={styles.photoHint}>Optional — add a photo to stand out</Text>
            </View>

            <Text style={styles.label}>Display name</Text>
            <TextInput
              style={styles.input}
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="How should we call you?"
              placeholderTextColor="rgba(138, 11, 12, 0.35)"
              autoCapitalize="words"
            />

            <Text style={styles.label}>Date of birth</Text>
            <Text style={styles.hint}>
              Your age is worked out from this date. It goes up on your birthday.
            </Text>
            <View style={styles.dobRow}>
              <TextInput
                style={[styles.input, styles.dobInput]}
                value={birthDay}
                onChangeText={(text) => setBirthDay(text.replace(/[^0-9]/g, '').slice(0, 2))}
                placeholder="DD"
                placeholderTextColor="rgba(138, 11, 12, 0.35)"
                keyboardType="number-pad"
                maxLength={2}
                accessibilityLabel="Birth day"
              />
              <TextInput
                style={[styles.input, styles.dobInput]}
                value={birthMonth}
                onChangeText={(text) => setBirthMonth(text.replace(/[^0-9]/g, '').slice(0, 2))}
                placeholder="MM"
                placeholderTextColor="rgba(138, 11, 12, 0.35)"
                keyboardType="number-pad"
                maxLength={2}
                accessibilityLabel="Birth month"
              />
              <TextInput
                style={[styles.input, styles.dobInput, styles.dobYear]}
                value={birthYear}
                onChangeText={(text) => setBirthYear(text.replace(/[^0-9]/g, '').slice(0, 4))}
                placeholder="YYYY"
                placeholderTextColor="rgba(138, 11, 12, 0.35)"
                keyboardType="number-pad"
                maxLength={4}
                accessibilityLabel="Birth year"
              />
            </View>
            {profileAge != null ? (
              <Text style={styles.hint}>Your profile will show age {profileAge}.</Text>
            ) : null}

            <Text style={styles.label}>Gender</Text>
            <View style={styles.genderRow}>
              {GENDERS.map((option) => {
                const selected = gender === option;
                return (
                  <Pressable
                    key={option}
                    onPress={() => setGender(option)}
                    style={[styles.genderBtn, selected && styles.genderBtnSelected]}
                  >
                    <Text style={[styles.genderBtnText, selected && styles.genderBtnTextSelected]}>
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>City</Text>
            <Text style={styles.hint}>
              We use your phone location to set your city for nearby matching.
            </Text>
            <View style={styles.cityRow}>
              <TextInput
                style={[styles.input, styles.cityInput]}
                value={city}
                onChangeText={setCity}
                placeholder={cityLoading ? 'Detecting your city…' : 'e.g. Lagos, Accra, Abuja'}
                placeholderTextColor="rgba(138, 11, 12, 0.35)"
                autoCapitalize="words"
              />
              <Pressable
                style={({ pressed }) => [styles.cityRefreshBtn, pressed && styles.pressed]}
                onPress={() => void refreshCityFromDevice()}
                disabled={cityLoading}
              >
                {cityLoading ? (
                  <ActivityIndicator color={COLORS.hero} size="small" />
                ) : (
                  <Ionicons name="locate" size={20} color={COLORS.ink} />
                )}
              </Pressable>
            </View>
          </View>
        );

      case 1:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepHeading}>About you</Text>
            <Text style={styles.stepSubheading}>Share your story and what makes you, you.</Text>

            <View style={styles.bioHeader}>
              <Text style={styles.label}>Bio</Text>
              <Text style={styles.charCounter}>{bio.length}/500</Text>
            </View>
            <TextInput
              style={styles.bioInput}
              value={bio}
              onChangeText={(text) => setBio(text.slice(0, 500))}
              placeholder="What are you passionate about? What kind of connection are you hoping for?"
              placeholderTextColor="rgba(138, 11, 12, 0.35)"
              multiline
              textAlignVertical="top"
              maxLength={500}
            />

            <Text style={styles.label}>Interests</Text>
            <Text style={styles.hint}>Select at least 2</Text>
            <View style={styles.chipGrid}>
              {INTERESTS.map((interest) => {
                const selected = interests.includes(interest);
                return (
                  <Pressable
                    key={interest}
                    onPress={() => toggleInterest(interest)}
                    style={[styles.chip, selected && styles.chipSelected]}
                  >
                    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                      {interest}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepHeading}>Your relationship goal</Text>
            <Text style={styles.stepSubheading}>Choose what you're looking for right now.</Text>

            {RELATIONSHIP_GOALS.map((goal) => {
              const selected = relationshipGoal === goal.id;
              return (
                <Pressable
                  key={goal.id}
                  onPress={() => setRelationshipGoal(goal.id)}
                  style={[styles.goalCard, selected && styles.goalCardSelected]}
                >
                  <View style={styles.goalIconWrap}>
                    <Ionicons name={goal.icon} size={26} color={COLORS.hero} />
                  </View>
                  <View style={styles.goalTextWrap}>
                    <Text style={[styles.goalTitle, selected && styles.goalTitleSelected]}>
                      {goal.title}
                    </Text>
                    <Text style={styles.goalDescription}>{goal.description}</Text>
                  </View>
                  {selected && (
                    <View style={styles.goalCheck}>
                      <Ionicons name="checkmark" size={16} color={COLORS.ivory} />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContent}>
            <GenotypePreferencePicker
              selected={preferredGenotypes}
              onChange={setPreferredGenotypes}
              onGetTested={() => setShowEducation(true)}
            />
          </View>
        );

      default:
        return null;
    }
  };

  if (showEducation) {
    return <KnowYourGenotype onBack={() => setShowEducation(false)} />;
  }

  return (
    <View style={styles.container}>
      <GenoPremiumChrome variant="ink" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
      <StatusBar style="light" />

      <View style={styles.header}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>

        <View style={styles.stepIndicatorRow}>
          {STEPS.map((label, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <View key={label} style={styles.stepIndicatorItem}>
                <View
                  style={[
                    styles.stepDot,
                    active && styles.stepDotActive,
                    done && styles.stepDotDone,
                  ]}
                >
                  {done ? (
                    <Ionicons name="checkmark" size={14} color={COLORS.ivory} />
                  ) : (
                    <Text
                      style={[
                        styles.stepDotText,
                        (active || done) && styles.stepDotTextActive,
                      ]}
                    >
                      {index + 1}
                    </Text>
                  )}
                </View>
                <Text style={[styles.stepLabel, active && styles.stepLabelActive]}>{label}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={{
            opacity: contentOpacity,
            transform: [{ translateX: contentTranslateX }],
          }}
        >
          <GenoFormCard>{renderStepContent()}</GenoFormCard>
        </Animated.View>
      </ScrollView>

      <GenoGlassSurface
        variant="linen"
        borderRadius={0}
        shadow="glassFloat"
        showTopRule
        intensity={64}
        style={styles.footerGlass}
        contentStyle={styles.footer}>
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.footerActions}>
          {step > 0 && (
            <Pressable style={styles.backBtn} onPress={handleBack} disabled={saving}>
              <Text style={styles.backBtnText}>Back</Text>
            </Pressable>
          )}

          <Animated.View
            style={[styles.ctaWrap, step === 0 && styles.ctaWrapFull, { transform: [{ scale: ctaScale }] }]}
          >
            <Pressable
              style={[styles.ctaWrapInner, saving && styles.ctaBtnDisabled]}
              disabled={saving}
              onPressIn={() => {
                Animated.spring(ctaScale, {
                  toValue: 0.97,
                  friction: 8,
                  tension: 180,
                  useNativeDriver: true,
                }).start();
              }}
              onPressOut={() => {
                Animated.spring(ctaScale, {
                  toValue: 1,
                  friction: 8,
                  tension: 180,
                  useNativeDriver: true,
                }).start();
              }}
              onPress={handleNext}
            >
              <LinearGradient
                colors={[COLORS.gold, '#C49A38']}
                style={styles.ctaBtn}
              >
                {saving ? (
                  <View style={styles.ctaInner}>
                    <ActivityIndicator color={COLORS.hero} size="small" />
                    <Text style={styles.ctaText}>Saving...</Text>
                  </View>
                ) : (
                  <Text style={styles.ctaText}>
                    {step === TOTAL_STEPS - 1 ? 'Complete Profile' : 'Continue'}
                  </Text>
                )}
              </LinearGradient>
            </Pressable>
          </Animated.View>
        </View>
      </GenoGlassSurface>
    </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: { flex: 1 },
  footerGlass: { overflow: 'hidden' },
  header: {
    paddingTop: 58,
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: COLORS.ivory,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138, 11, 12, 0.08)',
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(184, 188, 196, 0.35)',
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: COLORS.hero,
  },
  stepIndicatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepIndicatorItem: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(184, 188, 196, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotActive: {
    backgroundColor: COLORS.hero,
  },
  stepDotDone: {
    backgroundColor: COLORS.metallicSilver,
  },
  stepDotText: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(138, 11, 12, 0.5)',
  },
  stepDotTextActive: {
    color: COLORS.white,
  },
  stepLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(138, 11, 12, 0.45)',
    textAlign: 'center',
  },
  stepLabelActive: {
    color: COLORS.hero,
    fontWeight: '800',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  stepContent: {
    gap: 4,
  },
  stepHeading: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.hero,
    letterSpacing: -0.6,
    marginBottom: 6,
  },
  stepSubheading: {
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(138, 11, 12, 0.65)',
    fontWeight: '500',
    marginBottom: 20,
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: 8,
    gap: 10,
  },
  photoHint: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(138, 11, 12, 0.5)',
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.hero,
    marginTop: 14,
    marginBottom: 8,
  },
  hint: {
    fontSize: 12,
    color: 'rgba(138, 11, 12, 0.55)',
    marginTop: -4,
    marginBottom: 10,
    fontWeight: '500',
  },
  dobRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dobInput: {
    flex: 1,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  dobYear: {
    flex: 1.4,
  },
  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: GLASS.insetBorder,
    backgroundColor: GLASS.insetFill,
    paddingHorizontal: 14,
    fontSize: 16,
    color: COLORS.ink,
    fontWeight: '500',
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cityInput: {
    flex: 1,
  },
  cityRefreshBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: GLASS.insetBorder,
    backgroundColor: GLASS.insetFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 10,
  },
  genderBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: GLASS.insetBorder,
    backgroundColor: GLASS.insetFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  genderBtnSelected: {
    borderColor: COLORS.hero,
    backgroundColor: 'rgba(184, 188, 196, 0.25)',
  },
  genderBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(138, 11, 12, 0.6)',
  },
  genderBtnTextSelected: {
    color: COLORS.hero,
  },
  bioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  charCounter: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(138, 11, 12, 0.5)',
    marginBottom: 8,
  },
  bioInput: {
    minHeight: 140,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: GLASS.insetBorder,
    backgroundColor: GLASS.insetFill,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.ink,
    fontWeight: '500',
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: GLASS.insetBorder,
    backgroundColor: GLASS.insetFill,
  },
  chipSelected: {
    borderColor: COLORS.hero,
    backgroundColor: COLORS.hero,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(138, 11, 12, 0.7)',
  },
  chipTextSelected: {
    color: COLORS.ivory,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: GLASS.insetBorder,
    backgroundColor: GLASS.insetFill,
    marginBottom: 12,
    gap: 14,
  },
  goalCardSelected: {
    borderColor: COLORS.hero,
    backgroundColor: 'rgba(184, 188, 196, 0.2)',
    shadowColor: COLORS.hero,
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  goalIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(184, 188, 196, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalIcon: {
    fontSize: 26,
  },
  goalTextWrap: {
    flex: 1,
  },
  goalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.hero,
    marginBottom: 4,
  },
  goalTitleSelected: {
    color: COLORS.hero,
  },
  goalDescription: {
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(138, 11, 12, 0.62)',
    fontWeight: '500',
  },
  goalCheck: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.hero,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalCheckText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 34,
    paddingTop: 12,
    
  },
  footerActions: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  backBtn: {
    height: 56,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(138, 11, 12, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.hero,
  },
  ctaWrap: {
    flex: 1,
  },
  ctaWrapFull: {
    flex: 1,
  },
  ctaWrapInner: {
    borderRadius: 16,
    overflow: 'hidden',
    ...SHADOWS.button,
  },
  ctaBtn: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaBtnDisabled: {
    opacity: 0.75,
  },
  ctaInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ctaText: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.hero,
  },
  error: {
    color: '#A32D2D',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
});
