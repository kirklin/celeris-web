import type { AppPage } from "~/shared/pages";
import { describe, expect, it } from "vitest";
import { collectMessages } from "~/app/locales";
import { featurePages } from "~/app/router/pages";

interface Texts { [key: string]: Texts | string }

const sources = import.meta.glob<string>("../**/*.{ts,vue}", { eager: true, query: "?raw", import: "default" });
const messages = collectMessages() as Record<string, Texts>;

function flatten(texts: Texts, prefix = ""): Record<string, string> {
  return Object.assign({}, ...Object.entries(texts).map(([key, value]) =>
    typeof value === "string" ? { [prefix + key]: value } : flatten(value, `${prefix}${key}.`)));
}

function collectTitles(pages: AppPage[]): string[] {
  return pages.flatMap(({ meta, children = [] }) => [meta?.title ?? "", ...collectTitles(children)]).filter(Boolean);
}

const en = flatten(messages.en);
const zh = flatten(messages.zh);

describe("locales", () => {
  it("has the same texts in every language", () => {
    expect(Object.keys(zh).sort()).toEqual(Object.keys(en).sort());
  });

  it("uses the same placeholders in every language", () => {
    const getPlaceholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const key of Object.keys(en)) {
      expect(getPlaceholders(zh[key]), key).toEqual(getPlaceholders(en[key]));
    }
  });

  it("has every text the code asks for", () => {
    const keys = Object.values(sources).flatMap(source => [...source.matchAll(/\bt\(["']([\w.-]+)["']/g)].map(match => match[1]));
    expect(keys.length).toBeGreaterThan(50);
    expect(keys.filter(key => !(key in en))).toEqual([]);
  });

  it("has a title for every page", () => {
    expect(collectTitles(featurePages).filter(title => !(title in en))).toEqual([]);
  });
});
