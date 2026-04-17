import { cleanBullet, getIgnoreCase, num } from "./utils";

export function findListingRow(rows, auditAsin) {
  return rows.find(
    (r) =>
      String(getIgnoreCase(r, ["ASIN"]) || "")
        .trim()
        .toUpperCase() === auditAsin.toUpperCase()
  );
}

export function buildCurrentListing(row) {
  if (!row) return null;

  return {
    asin: getIgnoreCase(row, ["ASIN"]),
    title: getIgnoreCase(row, ["Title", "Current Title", "Product Title"]) || "",
    bullets: [1, 2, 3, 4, 5]
      .map((i) =>
        cleanBullet(
          getIgnoreCase(row, [`Bullet ${i}`, `Bullets ${i}`, `Key Feature ${i}`]) || ""
        )
      )
      .filter(Boolean),
  };
}

export function buildProductContext({
  brandName,
  auditAsin,
  allProductsRows,
  asinSpecificRows,
}) {
  const allProduct = findListingRow(allProductsRows, auditAsin) || {};
  const asinSpecific = findListingRow(asinSpecificRows, auditAsin) || asinSpecificRows[0] || {};

  return {
    brandName,
    auditAsin,
    productName:
      getIgnoreCase(asinSpecific, ["Product Name", "Title"]) ||
      getIgnoreCase(allProduct, ["Product Name", "Title"]) ||
      "",
    brand:
      getIgnoreCase(asinSpecific, ["Brand"]) ||
      getIgnoreCase(allProduct, ["Brand"]) ||
      brandName,
    price: getIgnoreCase(asinSpecific, ["Price"]) || getIgnoreCase(allProduct, ["Price"]) || "",
    rating:
      getIgnoreCase(asinSpecific, ["Star Rating"]) ||
      getIgnoreCase(allProduct, ["Star Rating"]) ||
      "",
    reviews:
      getIgnoreCase(asinSpecific, ["Reviews"]) ||
      getIgnoreCase(allProduct, ["Reviews"]) ||
      "",
    category:
      getIgnoreCase(asinSpecific, ["Category"]) ||
      getIgnoreCase(allProduct, ["Category"]) ||
      "",
    dimensions:
      getIgnoreCase(asinSpecific, ["Dimensions"]) ||
      getIgnoreCase(allProduct, ["Dimensions"]) ||
      "",
    weight:
      getIgnoreCase(asinSpecific, ["Weight"]) ||
      getIgnoreCase(allProduct, ["Weight"]) ||
      "",
    monthlyUnits: getIgnoreCase(allProduct, ["Monthly Units Sold"]) || "",
    monthlyRevenue: getIgnoreCase(allProduct, ["Monthly Revenue", "Net Revenue"]) || "",
  };
}

export function extractCompetitorAsins(cerebroRows) {
  const first = cerebroRows[0] || {};
  return Object.keys(first).filter((key) => /^[A-Z0-9]{10}$/.test(key));
}

export function computeKeywordOpportunities(cerebroRows, auditAsin) {
  if (!cerebroRows?.length) return [];

  const competitorAsins = extractCompetitorAsins(cerebroRows).filter(
    (asin) => asin.toUpperCase() !== auditAsin.toUpperCase()
  );

  return cerebroRows
    .map((row) => {
      const keyword = getIgnoreCase(row, ["Keyword Phrase", "Keyword"]);
      const searchVolume = num(getIgnoreCase(row, ["Search Volume"]));
      const targetRank = num(getIgnoreCase(row, ["Position (Rank)", "Position", "Rank"]));

      const competitorRanks = competitorAsins
        .map((asin) => ({ asin, rank: num(row[asin]) }))
        .filter((x) => x.rank && x.rank > 0)
        .sort((a, b) => a.rank - b.rank);

      const bestCompetitor = competitorRanks[0] || null;
      const competitorAvg = competitorRanks.length
        ? competitorRanks.reduce((sum, item) => sum + item.rank, 0) / competitorRanks.length
        : null;
      const rankingCompetitors =
        num(getIgnoreCase(row, ["Ranking Competitors (count)"])) ?? competitorRanks.length;
      const titleDensity = num(getIgnoreCase(row, ["Title Density"]));
      const iqScore = num(getIgnoreCase(row, ["Cerebro IQ Score"]));

      let opportunityType = "Monitor";
      if (searchVolume && searchVolume >= 250 && bestCompetitor && !targetRank) {
        opportunityType = "Missing coverage";
      } else if (
        searchVolume &&
        searchVolume >= 200 &&
        bestCompetitor &&
        targetRank &&
        targetRank - bestCompetitor.rank >= 15
      ) {
        opportunityType = "Rank gap";
      } else if (searchVolume && searchVolume >= 150 && titleDensity !== null && titleDensity <= 15) {
        opportunityType = "Low competition";
      }

      const score =
        (searchVolume || 0) * 0.45 +
        (iqScore || 0) * 0.2 +
        ((bestCompetitor && !targetRank ? 250 : 0) +
          (bestCompetitor && targetRank
            ? Math.max(targetRank - bestCompetitor.rank, 0)
            : 0) * 4) +
        ((titleDensity !== null ? Math.max(25 - titleDensity, 0) : 0) * 3) +
        (rankingCompetitors > 0 ? 20 : 0);

      return {
        keyword,
        searchVolume,
        targetRank,
        bestCompetitorRank: bestCompetitor?.rank ?? null,
        bestCompetitorAsin: bestCompetitor?.asin ?? null,
        avgCompetitorRank: competitorAvg ? Math.round(competitorAvg * 10) / 10 : null,
        rankGap: bestCompetitor ? (targetRank ? targetRank - bestCompetitor.rank : null) : null,
        rankingCompetitors,
        titleDensity,
        iqScore,
        opportunityType,
        score,
      };
    })
    .filter((row) => row.keyword && row.searchVolume)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);
}

export function pickPrimaryKeywords(opportunities) {
  return opportunities
    .filter((k) =>
      ["Missing coverage", "Rank gap", "Low competition"].includes(k.opportunityType)
    )
    .slice(0, 12)
    .map((k) => k.keyword);
}

export function buildAIPrompt({ brandName, auditAsin, context, currentListing, keywordOps }) {
  const primaryKeywords = pickPrimaryKeywords(keywordOps);

  const keywordLines = keywordOps
    .slice(0, 12)
    .map((k, idx) => {
      const parts = [
        `${idx + 1}. ${k.keyword}`,
        `Search volume: ${k.searchVolume ?? "n/a"}`,
        `Target rank: ${k.targetRank ?? "not ranking"}`,
        `Best competitor rank: ${k.bestCompetitorRank ?? "n/a"}`,
        `Gap: ${k.rankGap ?? (k.targetRank ? 0 : "missing")}`,
        `Opportunity: ${k.opportunityType}`,
        `Title density: ${k.titleDensity ?? "n/a"}`,
      ];
      return parts.join(" | ");
    })
    .join("\n");

  return `You are an expert Amazon SEO listing copywriter.

Your task is to write a stronger first draft for an Amazon product listing.

Brand: ${brandName}
Audit ASIN: ${auditAsin}
Product name/context: ${context.productName || "N/A"}
Category: ${context.category || "N/A"}
Price: ${context.price || "N/A"}
Rating: ${context.rating || "N/A"}
Reviews: ${context.reviews || "N/A"}
Dimensions: ${context.dimensions || "N/A"}
Weight: ${context.weight || "N/A"}

Current listing title:
${currentListing?.title || "N/A"}

Current bullets:
${(currentListing?.bullets || []).map((b, i) => `Bullet ${i + 1}: ${b}`).join("\n") || "N/A"}

Keyword opportunities from Helium 10 Cerebro:
${keywordLines}

Priority keywords to work into the draft naturally:
${primaryKeywords.join(", ")}

Requirements:
1. Write 1 Amazon title under 200 characters.
2. Put the highest-value keyword close to the front naturally.
3. Avoid keyword stuffing and repetition.
4. Make the title readable and conversion-focused.
5. Write exactly 5 bullet points.
6. Each bullet should lead with a clear benefit or feature phrase.
7. Use concise, persuasive language.
8. Do not invent technical specs that are not supported by the provided context.
9. Use only details supported by the current listing or product context.
10. Keep the output in JSON using this exact schema:
{
  "title": "...",
  "bullets": ["...", "...", "...", "...", "..."],
  "reasoning": {
    "primary_keywords_used": ["..."],
    "secondary_keywords_considered": ["..."],
    "notes": "short explanation"
  }
}`;
}