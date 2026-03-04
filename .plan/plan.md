

# Plan: Update News Section with Real Articles & Hero Button

## Overview
This plan updates the News Section to use real, verified news articles with working links, and changes the "View Documentation" button to link to news articles instead.

---

## Changes

### 1. Update HeroSection Button
**File:** `src/components/sections/HeroSection.tsx`

Change the "View Documentation" button to:
- Text: **"Read Industry News"** (or "View Related Articles")
- Add an `onClick` handler that scrolls to the News Section
- Add the `Newspaper` icon from lucide-react for visual clarity

### 2. Replace News Articles with Real Sources
**File:** `src/components/sections/NewsSection.tsx`

Replace the 4 placeholder articles with these 5 real articles:

| # | Title | Source | Category | Icon | Link |
|---|-------|--------|----------|------|------|
| 1 | India's Motor Insurance Market Enters a Digital Inflection Point | Reuters | Insurance | Shield | [Link](https://www.reuters.com/press-releases/india-motor-insurance-digital-inflection-point-usage-based-models-2025-11-18/) |
| 2 | Blockchain Explained | Reuters | Blockchain | Blocks | [Link](https://www.reuters.com/graphics/TECHNOLOGY-BLOCKCHAIN/010070P11GN/) |
| 3 | The First Google Self-Driving Car Accident Makes The Case For V2V | Forbes | V2V Safety | Car | [Link](https://www.forbes.com/sites/samabuelsamid/2016/03/07/the-first-google-self-driving-car-accident-makes-the-case-for-v2v-communications/) |
| 4 | How ACES Trends Are Driving The Future Of Transportation Safety | Forbes | Mobility | TrendingUp | [Link](https://www.forbes.com/councils/forbestechcouncil/2024/07/10/how-aces-trends-are-driving-the-future-of-transportation-safety/) |
| 5 | Should Cellphone Use by Drivers Be Illegal? | NY Times | Road Safety | AlertTriangle | [Link](https://archive.nytimes.com/roomfordebate.blogs.nytimes.com/2009/07/18/should-cellphone-use-by-drivers-be-illegal/) |

**Article card behavior:**
- Each card becomes a clickable link (`<a>` tag with `target="_blank"` and `rel="noopener noreferrer"`)
- Hover shows "Read full article →" with ExternalLink icon

### 3. Update Grid Layout
Since we now have 5 articles instead of 4, adjust the grid:
- First row: 3 cards
- Second row: 2 cards centered
- Use `md:grid-cols-3` for better distribution

---

## Technical Details

### HeroSection.tsx Changes
```text
Lines 128-136:
- Import Newspaper icon from lucide-react
- Accept onNewsClick prop (optional)
- Change button text to "Read Industry News"
- Add onClick to scroll to news section
```

### NewsSection.tsx Changes
```text
Lines 4-45:
- Replace newsItems array with 5 real articles
- Update icons: Shield, Blocks, Car, TrendingUp, AlertTriangle
- Add actual URLs to link property
- Update dates/sources to match real articles

Lines 92-134:
- Wrap article in <a> tag for external linking
- Update grid to md:grid-cols-3 for 5-item layout
```

---

## Summary
- **Hero button**: "View Documentation" → "Read Industry News" (scrolls to News section)
- **News articles**: Replace 4 fake → 5 real articles with working links
- **Article cards**: Clickable, open in new tab

