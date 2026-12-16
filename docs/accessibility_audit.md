# Accessibility Baseline Audit Report

## 1. Audit Overview

**Website Audited:** Coimbatore City Municipal Corporation (CCMC)  
**Website URL:** https://www.ccmc.gov.in/  
**Audit Tool:** Google Lighthouse / PageSpeed Insights  
**Audit Type:** Automated accessibility audit and manual keyboard testing
**Audit Date:** 15 December 2026

## 2. Lighthouse Baseline Scores

| Category | Score |
|---|---:|
| Performance | 37 |
| Accessibility | 71 |
| Best Practices | 65 |
| SEO | 67 |

## 3. Accessibility Findings

| ID | Finding | WCAG Reference | Priority |
|---|---|---|---|
| A11Y-01 | Images do not have alternative text | WCAG 1.1.1 | High |
| A11Y-02 | Frames or iframes do not have titles | WCAG 4.1.2 | High |
| A11Y-03 | Links do not have discernible names | WCAG 4.1.2 | High |
| A11Y-04 | Foreground and background colors have insufficient contrast | WCAG 1.4.3 | High |
| A11Y-05 | Links rely on color alone to be distinguishable | WCAG 1.4.1 | Medium |
| A11Y-06 | Lists contain invalid child elements | WCAG 1.3.1 | Medium |
| A11Y-07 | Touch targets are too small or insufficiently spaced | WCAG 2.5.8 | Medium |
| A11Y-08 | Heading levels are not sequentially descending | WCAG 1.3.1 | Medium |

Note: Priority levels are preliminary audit classifications and are not Lighthouse severity ratings.

## 3.1 Evidence

The following screenshots were captured during the audit:

- `screenshots/lighthouse-baseline.png`
- `screenshots/lighthouse-accessibility-findings.png`
- `screenshots/keyboard-testing.png`

## 4. Manual Keyboard Accessibility Testing

| Test | Result |
|---|---|
| Reach hamburger menu using Tab | Inconclusive |
| Visible focus outline | Pass |
| Navigate links and buttons without mouse | Pass |
| Open and close navigation menu using keyboard | Inconclusive |
| Keyboard focus trap test | Pass |

### Manual Testing Summary

The website allows keyboard navigation through links and buttons, and visible focus indication was observed. The navigation menu's keyboard accessibility requires further verification. The keyboard focus trap test was recorded as passing.
The hamburger menu could not be conclusively verified for keyboard-only access. Further manual testing is required before confirming full keyboard accessibility.

## 5. Recommendations

- Add meaningful alternative text to informative images.
- Provide descriptive titles for iframe elements.
- Ensure links have accessible names.
- Improve color contrast to meet WCAG requirements.
- Use visual indicators beyond color to identify links.
- Correct list markup and heading hierarchy.
- Increase touch target sizes and spacing.
- Verify navigation menu behavior using keyboard-only interaction.

## 6. Conclusion

The CCMC website received a Lighthouse accessibility score of 71. The audit identified multiple accessibility concerns that may affect users relying on screen readers, keyboard navigation, or visual contrast.

This baseline report records the initial findings and provides recommendations for future accessibility improvements.
