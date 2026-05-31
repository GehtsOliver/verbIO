import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, LayoutAnimation, Platform, UIManager, Modal, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { GrammarTree, GrammarNode } from '../../types/grammar-tree';
import { GrammarNodeRow } from './GrammarNodeRow';
import { CEFRLevel, GrammarTopicType } from '../../types';
import { PracticeLanguage } from '../../types/verb';
import { GrammarExplanation } from '../../types/curriculum';
import { getGrammarExplanation } from '../../data/grammar';
import { useFavoritesStore } from '../../stores/favorites-store';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';

function renderFormattedRule(text: string, textColor: string, bulletColor: string): React.ReactNode {
  const lines = text.split('\n');
  return lines.map((line, li) => {
    const isBullet = line.startsWith('• ') || line.startsWith('- ');
    const content = isBullet ? line.slice(2) : line;
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    const spans = parts.map((part, pi) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <Text key={pi} style={{ fontWeight: '700' }}>{part.slice(2, -2)}</Text>;
      }
      return part;
    });
    if (isBullet) {
      return (
        <View key={li} style={{ flexDirection: 'row', paddingLeft: 4, marginTop: li > 0 ? 3 : 0 }}>
          <Text style={{ color: bulletColor, fontSize: 15, lineHeight: 24, marginRight: 8 }}>•</Text>
          <Text style={{ color: textColor, fontSize: 15, lineHeight: 24, flex: 1 }}>{spans}</Text>
        </View>
      );
    }
    return (
      <Text key={li} style={{ color: textColor, fontSize: 15, lineHeight: 24, marginTop: li > 0 ? 10 : 0 }}>
        {spans}
      </Text>
    );
  });
}

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function getMinRecommendedLevel(diagnosticLevel?: string): CEFRLevel {
  if (!diagnosticLevel) return 'A1';
  const base = diagnosticLevel.replace('+', '') as CEFRLevel;
  const idx = CEFR_ORDER.indexOf(base);
  if (idx <= 0) return 'A1';
  return CEFR_ORDER[idx - 1];
}

import { SpecialFilter } from './CEFRFilterBar';

interface Props {
  tree: GrammarTree;
  uiLanguage: 'en' | 'es' | 'fr' | 'de';
  practiceLanguage: PracticeLanguage;
  cefrFilter: CEFRLevel | null;
  specialFilter: SpecialFilter;
  searchQuery: string;
  onDrill: (lessonIds: string[], topicLabel: string) => void;
  onSprint?: (lessonIds: string[], topicLabel: string) => void;
  recommendedTopics?: Set<GrammarTopicType>;
  diagnosticLevel?: string;
}

export function GrammarTreeView({ tree, uiLanguage, practiceLanguage, cefrFilter, specialFilter, searchQuery, onDrill, onSprint, recommendedTopics, diagnosticLevel }: Props) {
  const { colors, isDark } = useTheme();
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [infoModal, setInfoModal] = useState<{ title: string; explanation: GrammarExplanation } | null>(null);
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const isFavorited = useFavoritesStore((s) => s.isFavorited);
  const getFavorites = useFavoritesStore((s) => s.getFavorites);

  const toggleNode = useCallback((nodeId: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((prev) => ({ ...prev, [nodeId]: !prev[nodeId] }));
  }, []);

  const isRecommendedFilter = specialFilter === 'recommended';
  const isFavoritesFilter = specialFilter === 'favorites';
  const activeCefrFilter = cefrFilter;

  const favorites = getFavorites(practiceLanguage);

  const favoritesSet = useMemo(() => new Set(favorites), [favorites]);

  const minRecLevel = getMinRecommendedLevel(diagnosticLevel);
  const minRecIdx = CEFR_ORDER.indexOf(minRecLevel);

  const isRecommendedNode = useCallback((child: GrammarNode | undefined): boolean => {
    if (!child?.topicType || !recommendedTopics?.has(child.topicType)) return false;
    if (!child.cefrLevel) return true;
    return CEFR_ORDER.indexOf(child.cefrLevel) >= minRecIdx;
  }, [recommendedTopics, minRecIdx]);

  const filteredRootIds = useMemo(() => {
    if (isRecommendedFilter && recommendedTopics) {
      return tree.rootIds.filter((rootId) => {
        const root = tree.nodes[rootId];
        return root.children.some((childId) => isRecommendedNode(tree.nodes[childId]));
      });
    }
    if (isFavoritesFilter) {
      return tree.rootIds.filter((rootId) => {
        const root = tree.nodes[rootId];
        return root.children.some((childId) => favoritesSet.has(childId));
      });
    }
    if (!activeCefrFilter) return tree.rootIds;
    return tree.rootIds.filter((rootId) => {
      const root = tree.nodes[rootId];
      return root.children.some((childId) => {
        const child = tree.nodes[childId];
        if (!child) return false;
        if (!child.cefrLevel) return true;
        return child.cefrLevel === activeCefrFilter;
      });
    });
  }, [tree, activeCefrFilter, isRecommendedFilter, isFavoritesFilter, recommendedTopics, isRecommendedNode, favoritesSet]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const results: GrammarNode[] = [];
    for (const node of Object.values(tree.nodes)) {
      if (node.lessonIds.length === 0) continue;
      if (isFavoritesFilter && !favoritesSet.has(node.id)) continue;
      if (activeCefrFilter && node.cefrLevel && node.cefrLevel !== activeCefrFilter) continue;

      const matches =
        node.label[uiLanguage].toLowerCase().includes(q);

      if (matches) results.push(node);
    }
    return results;
  }, [tree, searchQuery, activeCefrFilter, isFavoritesFilter, favoritesSet]);

  const getFilteredTopics = useCallback((rootId: string): string[] => {
    const root = tree.nodes[rootId];
    if (isRecommendedFilter && recommendedTopics) {
      return (root?.children ?? []).filter((childId) => isRecommendedNode(tree.nodes[childId]));
    }
    if (isFavoritesFilter) {
      return (root?.children ?? []).filter((childId) => favoritesSet.has(childId));
    }
    if (!root || !activeCefrFilter) return root?.children ?? [];
    return root.children.filter((childId) => {
      const child = tree.nodes[childId];
      if (!child) return false;
      if (!child.cefrLevel) return true;
      return child.cefrLevel === activeCefrFilter;
    });
  }, [tree, activeCefrFilter, isRecommendedFilter, isFavoritesFilter, recommendedTopics, isRecommendedNode, favoritesSet]);

  const makeDrillHandler = useCallback((node: GrammarNode) => {
    if (node.lessonIds.length === 0) return () => {};
    return () => onDrill(node.lessonIds, node.label[uiLanguage]);
  }, [onDrill, uiLanguage]);

  const makeSprintHandler = useCallback((node: GrammarNode) => {
    if (!onSprint || node.lessonIds.length === 0) return undefined;
    return () => onSprint(node.lessonIds, node.label[uiLanguage]);
  }, [onSprint, uiLanguage]);

  const makeInfoHandler = useCallback((node: GrammarNode) => {
    if (node.lessonIds.length === 0) return undefined;
    const explanation = getGrammarExplanation(practiceLanguage, node.lessonIds[0]);
    if (!explanation) return undefined;
    return () => setInfoModal({ title: node.label[uiLanguage], explanation });
  }, [practiceLanguage, uiLanguage]);

  const handleRandomDrill = useCallback((visibleNodes: GrammarNode[]) => {
    const withLessons = visibleNodes.filter((n) => n.lessonIds.length > 0);
    if (withLessons.length === 0) return;
    const shuffled = withLessons.sort(() => Math.random() - 0.5);
    const pickedTopics = shuffled.slice(0, 3);
    const lessonIds = pickedTopics.map((n) => n.lessonIds[Math.floor(Math.random() * n.lessonIds.length)]);
    onDrill(lessonIds, t('home.randomDrill', { defaultValue: 'Random Exercises' }));
  }, [onDrill, t]);

  const renderRandomButton = (visibleNodes: GrammarNode[]) => {
    if (visibleNodes.length === 0) return null;
    return (
      <TouchableOpacity
        style={[styles.randomButton, { backgroundColor: isDark ? '#166534' : '#DCFCE7', borderColor: isDark ? '#22863a' : '#BBF7D0' }]}
        onPress={() => handleRandomDrill(visibleNodes)}
        activeOpacity={0.7}
      >
        <Ionicons name="shuffle" size={18} color={isDark ? '#86EFAC' : '#15803D'} />
        <Text style={[styles.randomButtonText, { color: isDark ? '#F0FDF4' : '#15803D' }]}>
          {t('home.randomDrill', { defaultValue: 'Random Exercises' })}
        </Text>
        <Text style={[styles.randomButtonCount, { color: isDark ? '#86EFAC' : '#166534' }]}>
          {visibleNodes.length}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderCategory = (rootId: string): React.ReactNode => {
    const root = tree.nodes[rootId];
    if (!root) return null;

    const isExpanded = expanded[rootId] ?? (isRecommendedFilter || isFavoritesFilter);
    const topicIds = getFilteredTopics(rootId);

    return (
      <View
        key={rootId}
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      >
        <GrammarNodeRow
          node={root}
          depth={0}
          expanded={isExpanded}
          hasChildren={true}
          uiLanguage={uiLanguage}
          onToggle={() => toggleNode(rootId)}
          onDrill={() => {}}
          topicCount={topicIds.length}
        />
        {isExpanded && (
          <View style={[styles.cardBody, { borderTopColor: colors.border }]}>
            {topicIds.map((topicId, idx) => {
              const topic = tree.nodes[topicId];
              if (!topic) return null;
              return (
                <GrammarNodeRow
                  key={topicId}
                  node={topic}
                  depth={1}
                  expanded={false}
                  hasChildren={false}
                  uiLanguage={uiLanguage}
                  onToggle={() => {}}
                  onDrill={makeDrillHandler(topic)}
                  onSprint={makeSprintHandler(topic)}
                  onInfo={makeInfoHandler(topic)}
                  onFavoriteToggle={() => toggleFavorite(practiceLanguage, topic.id)}
                  isFavorited={isFavorited(practiceLanguage, topic.id)}
                  isLast={idx === topicIds.length - 1}
                />
              );
            })}
          </View>
        )}
      </View>
    );
  };

  if (searchResults !== null) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.contentWrapper}>
          {searchResults.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={[typography.body, { color: colors.textSecondary }]}>
                {uiLanguage === 'de' ? 'Keine Ergebnisse' :
                 uiLanguage === 'fr' ? 'Aucun résultat' :
                 uiLanguage === 'es' ? 'Sin resultados' : 'No results'}
              </Text>
            </View>
          ) : (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {searchResults.map((node, idx) => (
                <GrammarNodeRow
                  key={node.id}
                  node={node}
                  depth={1}
                  expanded={false}
                  hasChildren={false}
                  uiLanguage={uiLanguage}
                  onToggle={() => {}}
                  onDrill={makeDrillHandler(node)}
                  onSprint={makeSprintHandler(node)}
                  onInfo={makeInfoHandler(node)}
                  onFavoriteToggle={() => toggleFavorite(practiceLanguage, node.id)}
                  isFavorited={isFavorited(practiceLanguage, node.id)}
                  isLast={idx === searchResults.length - 1}
                />
              ))}
            </View>
          )}
          {renderRandomButton(searchResults ?? [])}
          <View style={styles.bottomPadding} />
        </View>
      </ScrollView>
    );
  }

  if (isFavoritesFilter && favoritesSet.size === 0) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.contentWrapper}>
          <View style={styles.emptyState}>
            <Ionicons name="bookmark-outline" size={36} color={colors.textMuted} style={{ marginBottom: 12 }} />
            <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center' }]}>
              {uiLanguage === 'de' ? 'Noch keine Favoriten gespeichert' :
               uiLanguage === 'fr' ? 'Aucun favori enregistré' :
               uiLanguage === 'es' ? 'No hay favoritos guardados' :
               'No favorites saved yet'}
            </Text>
          </View>
          <View style={styles.bottomPadding} />
        </View>
      </ScrollView>
    );
  }

  if (isRecommendedFilter && filteredRootIds.length === 0) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.contentWrapper}>
          <View style={styles.emptyState}>
            <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center' }]}>
              {uiLanguage === 'de' ? 'Keine Schwachstellen gefunden — gut gemacht!' :
               uiLanguage === 'fr' ? 'Aucun point faible trouvé — bien joué !' :
               uiLanguage === 'es' ? 'No se encontraron debilidades — ¡buen trabajo!' :
               'No weaknesses found — well done!'}
            </Text>
          </View>
          <View style={styles.bottomPadding} />
        </View>
      </ScrollView>
    );
  }

  return (
    <>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.contentWrapper}>
          {filteredRootIds.map((rootId) => renderCategory(rootId))}
          {renderRandomButton(
            filteredRootIds.flatMap((rootId) =>
              getFilteredTopics(rootId).map((id) => tree.nodes[id]).filter(Boolean)
            )
          )}
          <View style={styles.bottomPadding} />
        </View>
      </ScrollView>
      <Modal visible={!!infoModal} transparent animationType="slide" onRequestClose={() => setInfoModal(null)}>
        <View style={styles.modalBackdrop}>
          <TouchableOpacity style={styles.modalDismiss} activeOpacity={1} onPress={() => setInfoModal(null)} />
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={[styles.modalHandle, { backgroundColor: colors.border }]} />
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]} numberOfLines={2}>{infoModal?.title}</Text>
              <TouchableOpacity onPress={() => setInfoModal(null)} hitSlop={12} style={styles.modalClose}>
                <Ionicons name="close-circle" size={26} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            {infoModal && (
              <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={true}>
                <View style={[styles.ruleCard, { backgroundColor: colors.surface }]}>
                  {renderFormattedRule(infoModal.explanation.rule[uiLanguage], colors.text, colors.primary)}
                </View>
                <Text style={[styles.examplesHeader, { color: colors.textSecondary }]}>
                  {uiLanguage === 'de' ? 'Beispiele' : uiLanguage === 'fr' ? 'Exemples' : uiLanguage === 'es' ? 'Ejemplos' : 'Examples'}
                </Text>
                {infoModal.explanation.examples.map((ex, i) => (
                  <View key={i} style={[styles.exampleRow, { borderLeftColor: colors.primary, backgroundColor: colors.surface }]}>
                    <Text style={[styles.exampleSentence, { color: colors.text }]}>
                      {ex.sentence}
                    </Text>
                    <Text style={[styles.exampleTranslation, { color: colors.textSecondary }]}>
                      {ex.translation[uiLanguage]}
                    </Text>
                  </View>
                ))}
                <View style={{ height: 24 }} />
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentWrapper: {
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
    overflow: 'hidden',
  },
  cardBody: {
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  bottomPadding: {
    height: 40,
  },
  randomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 4,
    marginBottom: 12,
    gap: 10,
  },
  randomButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
  randomButtonCount: {
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.7,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalDismiss: {
    flex: 1,
  },
  modalContent: {
    maxHeight: '85%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  modalHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
    marginRight: 12,
  },
  modalClose: {
    padding: 2,
  },
  modalBody: {
    flexGrow: 0,
  },
  ruleCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  examplesHeader: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  exampleRow: {
    borderLeftWidth: 3,
    paddingLeft: 14,
    paddingVertical: 12,
    paddingRight: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  exampleSentence: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  exampleTranslation: {
    fontSize: 14,
    lineHeight: 20,
  },
});
