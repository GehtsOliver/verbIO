import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { GrammarTree, GrammarNode } from '../../types/grammar-tree';
import { GrammarNodeRow } from './GrammarNodeRow';
import { CEFRLevel, GrammarTopicType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface Props {
  tree: GrammarTree;
  uiLanguage: 'en' | 'es' | 'fr' | 'de';
  cefrFilter: CEFRLevel | 'recommended' | null;
  searchQuery: string;
  onDrill: (lessonIds: string[], topicLabel: string) => void;
  onSprint?: (lessonIds: string[], topicLabel: string) => void;
  recommendedTopics?: Set<GrammarTopicType>;
}

export function GrammarTreeView({ tree, uiLanguage, cefrFilter, searchQuery, onDrill, onSprint, recommendedTopics }: Props) {
  const { colors } = useTheme();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleNode = useCallback((nodeId: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((prev) => ({ ...prev, [nodeId]: !prev[nodeId] }));
  }, []);

  const isRecommendedFilter = cefrFilter === 'recommended';
  const activeCefrFilter = isRecommendedFilter ? null : cefrFilter;

  const filteredRootIds = useMemo(() => {
    if (isRecommendedFilter && recommendedTopics) {
      return tree.rootIds.filter((rootId) => {
        const root = tree.nodes[rootId];
        return root.children.some((childId) => {
          const child = tree.nodes[childId];
          return child?.topicType && recommendedTopics.has(child.topicType);
        });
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
  }, [tree, activeCefrFilter, isRecommendedFilter, recommendedTopics]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const results: GrammarNode[] = [];
    for (const node of Object.values(tree.nodes)) {
      if (node.lessonIds.length === 0) continue;
      if (activeCefrFilter && node.cefrLevel && node.cefrLevel !== activeCefrFilter) continue;

      const matches =
        node.label[uiLanguage].toLowerCase().includes(q);

      if (matches) results.push(node);
    }
    return results;
  }, [tree, searchQuery, activeCefrFilter]);

  const getFilteredTopics = useCallback((rootId: string): string[] => {
    const root = tree.nodes[rootId];
    if (isRecommendedFilter && recommendedTopics) {
      return (root?.children ?? []).filter((childId) => {
        const child = tree.nodes[childId];
        return child?.topicType && recommendedTopics.has(child.topicType);
      });
    }
    if (!root || !activeCefrFilter) return root?.children ?? [];
    return root.children.filter((childId) => {
      const child = tree.nodes[childId];
      if (!child) return false;
      if (!child.cefrLevel) return true;
      return child.cefrLevel === activeCefrFilter;
    });
  }, [tree, activeCefrFilter, isRecommendedFilter, recommendedTopics]);

  const makeDrillHandler = useCallback((node: GrammarNode) => {
    if (node.lessonIds.length === 0) return () => {};
    return () => onDrill(node.lessonIds, node.label[uiLanguage]);
  }, [onDrill, uiLanguage]);

  const makeSprintHandler = useCallback((node: GrammarNode) => {
    if (!onSprint || node.lessonIds.length === 0) return undefined;
    return () => onSprint(node.lessonIds, node.label[uiLanguage]);
  }, [onSprint, uiLanguage]);

  const renderCategory = (rootId: string): React.ReactNode => {
    const root = tree.nodes[rootId];
    if (!root) return null;

    const isExpanded = expanded[rootId] ?? isRecommendedFilter;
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
                  isLast={idx === searchResults.length - 1}
                />
              ))}
            </View>
          )}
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
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.contentWrapper}>
        {filteredRootIds.map((rootId) => renderCategory(rootId))}
        <View style={styles.bottomPadding} />
      </View>
    </ScrollView>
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
});
