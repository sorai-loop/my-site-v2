import type { ArticleItem } from '../types/article';

export type TagCount = {
  tag: string;
  count: number;
};

type TagStats = {
  count: number;
  latestTimestamp: number;
};

const parseArticleTimestamp = (article: ArticleItem): number => {
  const raw = article.createdAt || article.publishedAt;
  if (!raw) return 0;

  // YYYY-MM 形式の場合は YYYY-MM-01 としてパース
  const normalized = /^\d{4}-\d{2}$/.test(raw) ? `${raw}-01` : raw;
  const parsed = Date.parse(normalized);
  return Number.isNaN(parsed) ? 0 : parsed;
};

const collectTagStats = (articles: ArticleItem[]): [string, TagStats][] => {
  const stats = new Map<string, TagStats>();

  for (const article of articles) {
    if (!article.tags) continue;
    const timestamp = parseArticleTimestamp(article);

    for (const tag of article.tags) {
      const current = stats.get(tag);
      if (current) {
        current.count += 1;
        if (timestamp > current.latestTimestamp) {
          current.latestTimestamp = timestamp;
        }
      } else {
        stats.set(tag, { count: 1, latestTimestamp: timestamp });
      }
    }
  }

  return Array.from(stats.entries()).sort((a, b) => {
    // 出現回数の降順
    if (b[1].count !== a[1].count) {
      return b[1].count - a[1].count;
    }
    // 最近使用された順（最新記事日時の降順）
    if (b[1].latestTimestamp !== a[1].latestTimestamp) {
      return b[1].latestTimestamp - a[1].latestTimestamp;
    }
    // あいうえお順
    return a[0].localeCompare(b[0], 'ja');
  });
};

/**
 * 記事配列から各タグの出現回数を集計し、
 * 1. 出現回数の降順
 * 2. 最近使用された順
 * 3. あいうえお順
 * でソートしたタグ名の配列を返します。
 */
export const countArticleTags = (articles: ArticleItem[]): string[] => {
  return collectTagStats(articles).map(([tag]) => tag);
};

/**
 * タグごとの出現回数付き配列を取得するヘルパー関数
 */
export const getArticleTagCounts = (articles: ArticleItem[]): TagCount[] => {
  return collectTagStats(articles).map(([tag, { count }]) => ({ tag, count }));
};
