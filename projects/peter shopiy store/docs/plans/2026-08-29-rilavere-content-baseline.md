# Rilavere Content Baseline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Do not modify Shopify theme code or Admin resources until Peter approves the corresponding content source.

**Goal:** Complete the minimum truthful content baseline and relationship map needed to turn the existing Rilavere IA skeleton into a reviewable unpublished site.

**Architecture:** Markdown files under `docs/requirements/` remain the content source of truth. Each page or content type is drafted and approved before any Theme Editor, Shopify Admin, metafield, navigation, or template binding. Missing optional content remains hidden rather than being replaced with fake cards or filler articles.

**Tech Stack:** Shopify Pages, Blog/Articles, Collections, Product Metafields, Navigation, Theme Editor, Dawn JSON templates, Markdown review files.

---

## Current completed content

- Policy content: `docs/requirements/2026-08-29-rilavere-policy-draft-v1.md`
- Chinese policy review: `docs/requirements/2026-08-29-rilavere-policy-draft-v1.zh-CN.md`
- Our Story implementation baseline: `docs/requirements/2026-08-29-rilavere-our-story-copy-v2.md`
- SHOP Hub headline and introduction already exist in `templates/list-collections.json`.
- Product Facts exist for the current 20 products, but the old raised-material wording and size model require correction.

## Task 1: Journal seed content

**Files:**
- Create: `docs/requirements/2026-08-29-rilavere-journal-seed-v1.md`

- [ ] Draft one real launch article titled `From Image to Dimension: What Makes a Picture Work in Relief`.
- [ ] Use the Shopify Article tag `Behind the Art` only.
- [ ] Explain image selection, dimensional judgment, confirmed material structure, surface and light without using unconfirmed production metrics.
- [ ] Add one CTA to `/collections`.
- [ ] Define one related Collection and up to three real related Products after the article text is approved.
- [ ] Provide English storefront copy and Chinese review copy.
- [ ] Run copywriting and copy-editing checks for clarity, evidence, specificity and unsupported claims.
- [ ] Obtain Peter approval before creating or publishing a Shopify Article.

**Launch behavior:** The Journal Hub may show one real `Behind the Art` category. `Guides` and `Inspiration` remain hidden until real articles exist.

## Task 2: Help and FAQ content

**Files:**
- Create: `docs/requirements/2026-08-29-rilavere-help-faq-copy-v1.md`

- [ ] Write a short Help introduction.
- [ ] Create truthful summaries for FAQ, Shipping, Returns, Order Support and Care.
- [ ] Link Shipping and Returns summaries to the approved policy content rather than duplicating full policies.
- [ ] Use `support@rilavere.com` for support and privacy requests.
- [ ] Avoid response-time promises, phone support promises and unconfirmed care claims.
- [ ] Provide English storefront copy and Chinese review copy.
- [ ] Obtain Peter approval before adding summaries or Page links in Theme Editor.

## Task 3: Contact content

**Files:**
- Create: `docs/requirements/2026-08-29-rilavere-contact-copy-v1.md`

- [ ] Keep the existing Shopify Contact Form and its validation behavior.
- [ ] Write one short contact introduction focused on product, order and support questions.
- [ ] Replace public `info@rilavere.com` references with `support@rilavere.com`.
- [ ] Keep the Hong Kong legal address separate from the Jinjiang returns facility.
- [ ] Link to Help, Shipping and Returns after those resources exist.
- [ ] Provide English storefront copy and Chinese review copy.
- [ ] Obtain Peter approval before modifying Contact Page or Theme Editor settings.

## Task 4: Product content corrections

**Files:**
- Create: `docs/requirements/2026-08-29-rilavere-product-content-corrections-v1.md`
- Later data update: `docs/rilavere/product-facts-v1.json`
- Later data update: `docs/rilavere/product-metafield-payloads-v1.json`

- [ ] Replace `high-transparency resin` as a standalone material with the confirmed structure: 3 mm tempered glass, UV colour ink, clear UV varnish and wood frame.
- [ ] Retain 20×20, 30×30, 30×40 and 40×40cm as valid size directions.
- [ ] Keep 20×20 as tabletop + wall.
- [ ] Keep 40×40 as wall only.
- [ ] Do not claim tabletop use for 30×30 or 30×40 until confirmed.
- [ ] List every affected metafield and product record before any Shopify write.
- [ ] Obtain Peter approval before changing Shopify product metafields.

## Task 5: Collection launch content audit

**Files:**
- Create: `docs/requirements/2026-08-29-rilavere-collection-content-audit-v1.md`

- [ ] Audit the current descriptions for all 16 automatic Collections.
- [ ] Keep accurate, concise descriptions that already support product discovery.
- [ ] Rewrite only descriptions that are empty, generic or inconsistent with the confirmed material and product language.
- [ ] Do not create a Guide Article or Related Collections assignment solely to fill an empty slot.
- [ ] Bind the first Journal article only to Collections whose subject genuinely matches it.
- [ ] Obtain Peter approval before updating Collection descriptions or Theme Editor relationships.

## Task 6: Content relationship map

**Files:**
- Create: `docs/requirements/2026-08-29-rilavere-content-binding-map-v1.md`

- [ ] Map Home, SHOP, Collection, Product, Our Story, Journal, Article, Help, Contact and Policies to their approved content sources.
- [ ] Record the first real Article tag, related Collection and related Products.
- [ ] Record Help-to-Policy and Contact-to-Help links.
- [ ] Record Footer destinations and `support@rilavere.com` replacement targets.
- [ ] Mark every relationship as `approved`, `pending resource`, or `hidden`.
- [ ] Keep SHOP root navigation at `/collections/all` until the new Hub is available in the live theme.

## Task 7: Shopify unpublished binding after content approval

**Files later affected:**
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/page.about.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/blog.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/article.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/page.help.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/page.contact.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/tests/rilavere-editorial-pages.contract.test.mjs`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/tests/rilavere-journal-architecture.contract.test.mjs`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/tests/rilavere-support-architecture.contract.test.mjs`

- [ ] Create or update only approved Shopify resources in the unpublished workflow.
- [ ] Keep About and Help hidden until publication planning.
- [ ] Create one real Journal Article; do not create filler entries for empty tags.
- [ ] Update Contact email and matching tests from `info@rilavere.com` to `support@rilavere.com`.
- [ ] Pull Theme Editor JSON to a temporary directory before any CLI push.
- [ ] Run targeted contract tests and full Theme Check.
- [ ] Verify the target theme remains unpublished.
- [ ] Do not publish the theme, pages, policies or navigation without Peter’s explicit approval.

## Recommended execution order for today

1. Journal seed article.
2. Help / FAQ copy.
3. Contact copy.
4. Product content correction matrix.
5. Collection content audit.
6. Content relationship map.

This order produces one real content path first, then completes support content, corrects shared product facts, and only then binds relationships.

