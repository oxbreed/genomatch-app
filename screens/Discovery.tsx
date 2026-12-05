import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import EmptyState from '../src/components/EmptyState';
import FilterSheet, {
  DEFAULT_DISCOVERY_FILTERS,
  applyDiscoveryFilters,
  type DiscoveryFilters,
} from '../src/components/FilterSheet';
import DiscoverFilterBar from '../src/components/discover/DiscoverFilterBar';
import DiscoverPersonCard from '../src/components/discover/DiscoverPersonCard';
import { DiscoverMatchModal, DiscoverProfileSheet } from '../src/components/discover';
import ReportBlockSheet from '../src/components/ReportBlockSheet';
import { COLORS, FONT_FAMILY, SPACING } from '../src/theme';
import {
  fetchDiscoveryProfiles,
  getViewerProfileSnapshot,
  type DiscoveryDeckStats,
  type ViewerProfileSnapshot,
} from '../src/lib/profiles';
import { clearMyPasses, recordLike, recordPass } from '../src/lib/likes';
import { formatSecurityError } from '../src/lib/security';
import { getMatchIdForProfile } from '../src/lib/matches';
import { togglePreferredGenotype } from '../src/lib/genotypePreferences';
import type { DiscoveryProfile, DistanceBand, Genotype } from '../src/types/database';

type DiscoveryProps = {
  isActive?: boolean;
  onMatchCreated?: () => void;
  onStartChat?: (matchId: string, profile?: DiscoveryProfile) => void;
};

export default function Discovery({ isActive = true, onMatchCreated, onStartChat }: DiscoveryProps = {}) {
  const [allProfiles, setAllProfiles] = useState<DiscoveryProfile[]>([]);
  const [filters, setFilters] = useState<DiscoveryFilters>(DEFAULT_DISCOVERY_FILTERS);
  const [genotypeChips, setGenotypeChips] = useState<Genotype[]>([]);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [focus, setFocus] = useState<DiscoveryProfile | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const [matchedName, setMatchedName] = useState('');
  const [matchedProfile, setMatchedProfile] = useState<DiscoveryProfile | null>(null);
  const [matchedMatchId, setMatchedMatchId] = useState<string | null>(null);
  const [viewerSnapshot, setViewerSnapshot] = useState<ViewerProfileSnapshot | null>(null);
  const [viewerGenotype, setViewerGenotype] = useState<Genotype | null>(null);
  const [actionError, setActionError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deckStats, setDeckStats] = useState<DiscoveryDeckStats | null>(null);
  const [clearingPasses, setClearingPasses] = useState(false);
  const [showModeration, setShowModeration] = useState(false);
  const sheetY = useRef(new Animated.Value(800)).current;
  const sheetBackdrop = useRef(new Animated.Value(0)).current;
  const likePulse = useRef(new Animated.Value(1)).current;

  const visible = useMemo(
    () => applyDiscoveryFilters(allProfiles, { ...filters, selectedGenotypes: genotypeChips }),
    [allProfiles, filters, genotypeChips]
  );

  const loadProfiles = useCallback(async () => {
    setLoadError('');
    setLoading(true);
    try {
      const [{ profiles, viewerGenotype: loaded, deckStats: stats }, viewer] = await Promise.all([
        fetchDiscoveryProfiles({
          genotypes: genotypeChips.length ? genotypeChips : null,
          verifiedOnly: filters.verifiedOnly,
        }),
        getViewerProfileSnapshot(),
      ]);
      setAllProfiles(profiles);
      setViewerGenotype(loaded);
      setViewerSnapshot(viewer);
      setDeckStats(stats);
    } catch (err) {
      setAllProfiles([]);
      setDeckStats(null);
      setLoadError(err instanceof Error ? err.message : 'Could not load people');
    } finally {
      setLoading(false);
    }
  }, [filters.verifiedOnly, genotypeChips]);

  useEffect(() => {
    if (isActive) void loadProfiles();
  }, [isActive, loadProfiles]);

  const openSheet = (profile: DiscoveryProfile) => {
    setFocus(profile);
    setSheetOpen(true);
    sheetY.setValue(800);
    Animated.spring(sheetY, { toValue: 0, useNativeDriver: true, friction: 9 }).start();
    Animated.timing(sheetBackdrop, { toValue: 1, duration: 180, useNativeDriver: true }).start();
  };

  const closeSheet = (done?: () => void) => {
    Animated.timing(sheetY, { toValue: 800, duration: 180, useNativeDriver: true }).start(() => {
      setSheetOpen(false);
      done?.();
    });
    Animated.timing(sheetBackdrop, { toValue: 0, duration: 180, useNativeDriver: true }).start();
  };

  const act = useCallback(
    async (profile: DiscoveryProfile, direction: 'like' | 'pass') => {
      setBusyId(profile.id);
      setActionError('');
      setAllProfiles((prev) => prev.filter((row) => row.id !== profile.id));
      if (direction === 'like') {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      try {
        if (profile.isMock) {
          if (direction === 'like') {
            setMatchedName(profile.name.split(' ')[0] ?? profile.name);
            setMatchedProfile(profile);
            setMatchedMatchId(null);
            setShowMatch(true);
          }
          return;
        }
        if (direction === 'like') {
          const { isMutualMatch, matchId } = await recordLike(profile.id);
          if (isMutualMatch) {
            setMatchedName(profile.name.split(' ')[0] ?? profile.name);
            setMatchedProfile(profile);
            setMatchedMatchId(matchId);
            setShowMatch(true);
            onMatchCreated?.();
          }
        } else {
          await recordPass(profile.id);
        }
      } catch (err) {
        setActionError(formatSecurityError(err, 'Could not save that choice'));
        void loadProfiles();
      } finally {
        setBusyId(null);
      }
    },
    [loadProfiles, onMatchCreated]
  );

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.kicker}>Discover</Text>
            <Text style={styles.title}>
              People who fit <Text style={styles.titleEm}>your</Text> preferences
            </Text>
            <DiscoverFilterBar
              genotypes={genotypeChips}
              onToggleGenotype={(id) => setGenotypeChips((current) => togglePreferredGenotype(current, id))}
              sharedInterests={filters.compatibilityMode === 'high'}
              onToggleSharedInterests={() =>
                setFilters((current) => ({
                  ...current,
                  compatibilityMode: current.compatibilityMode === 'high' ? 'all' : 'high',
                }))
              }
              distanceBand={filters.distanceBand}
              onDistance={(band: 'any' | DistanceBand) =>
                setFilters((current) => ({ ...current, distanceBand: band }))
              }
            />
            <Pressable onPress={() => setShowFilterSheet(true)} style={styles.more} accessibilityRole="button">
              <Text style={styles.moreText}>More filters</Text>
            </Pressable>
            {actionError ? <Text style={styles.error}>{actionError}</Text> : null}
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator color={COLORS.brandBlack} style={styles.pad} />
          ) : (
            <View style={styles.pad}>
              <EmptyState
                type={loadError ? 'no-profiles' : 'no-results'}
                title={loadError ? 'Could not load people' : 'No one fits these preferences'}
                subtitle={
                  loadError ||
                  (deckStats && deckStats.passed > 0
                    ? 'People you passed stay hidden until you show them again.'
                    : 'Try another letter, or check back as more members join.')
                }
              />
              {deckStats && deckStats.passed > 0 ? (
                <Pressable
                  style={styles.more}
                  disabled={clearingPasses}
                  onPress={() => {
                    setClearingPasses(true);
                    void clearMyPasses()
                      .then(() => loadProfiles())
                      .finally(() => setClearingPasses(false));
                  }}
                >
                  <Text style={styles.moreText}>{clearingPasses ? 'Updating…' : 'Show passed people again'}</Text>
                </Pressable>
              ) : null}
            </View>
          )
        }
        renderItem={({ item }) => (
          <DiscoverPersonCard
            profile={item}
            busy={busyId === item.id}
            onOpen={() => openSheet(item)}
            onLike={() => void act(item, 'like')}
            onPass={() => void act(item, 'pass')}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.gap} />}
      />

      <FilterSheet
        visible={showFilterSheet}
        filters={{ ...filters, selectedGenotypes: genotypeChips }}
        previewProfiles={allProfiles}
        onClose={() => setShowFilterSheet(false)}
        onApply={(next) => {
          setGenotypeChips(next.selectedGenotypes);
          setFilters(next);
        }}
      />

      <DiscoverProfileSheet
        visible={sheetOpen}
        profile={focus}
        viewerGenotype={viewerGenotype}
        backdropOpacity={sheetBackdrop}
        translateY={sheetY}
        likePulseScale={likePulse}
        onClose={() => closeSheet()}
        onPass={() => focus && closeSheet(() => void act(focus, 'pass'))}
        onLike={() => focus && closeSheet(() => void act(focus, 'like'))}
        onSuperLike={() => focus && closeSheet(() => void act(focus, 'like'))}
        onReport={() => setShowModeration(true)}
      />

      {focus ? (
        <ReportBlockSheet
          visible={showModeration}
          onClose={() => setShowModeration(false)}
          targetUserId={focus.id}
          targetName={focus.name}
          onBlocked={() => {
            setAllProfiles((prev) => prev.filter((row) => row.id !== focus.id));
            setShowModeration(false);
            closeSheet();
          }}
        />
      ) : null}

      <DiscoverMatchModal
        visible={showMatch}
        matchName={matchedName}
        profile={matchedProfile}
        viewer={viewerSnapshot}
        onContinue={() => setShowMatch(false)}
        onSendMessage={() => {
          const profile = matchedProfile;
          const matchId = matchedMatchId;
          setShowMatch(false);
          if (matchId) onStartChat?.(matchId, profile ?? undefined);
          else if (profile && !profile.isMock) {
            void getMatchIdForProfile(profile.id).then((id) => {
              if (id) onStartChat?.(id, profile);
            });
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cream },
  list: { paddingHorizontal: SPACING.lg, paddingBottom: 140 },
  header: { paddingTop: 56, paddingBottom: SPACING.md, gap: SPACING.sm },
  kicker: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: COLORS.goldDeep,
  },
  title: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 34,
    lineHeight: 40,
    color: COLORS.brandBlack,
  },
  titleEm: {
    fontFamily: FONT_FAMILY.serifItalic,
    color: COLORS.logoRed,
  },
  more: { minHeight: 44, justifyContent: 'center' },
  moreText: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    color: COLORS.logoRed,
    textDecorationLine: 'underline',
  },
  error: { fontFamily: FONT_FAMILY.gothamBook, fontSize: 15, color: COLORS.error },
  pad: { paddingVertical: SPACING.xl },
  gap: { height: SPACING.md },
});
