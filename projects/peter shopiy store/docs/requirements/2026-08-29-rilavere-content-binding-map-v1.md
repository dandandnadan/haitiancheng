# Rilavere Content Relationship and Binding Map v1

**Status:** Internal review draft  
**Date:** 2026-08-29  
**Scope:** Safe first-launch content relationships for the existing IA and unpublished theme  
**Rule:** A relationship is bound only when both endpoints are real and the current Shopify template can represent the relationship without leaking it to unrelated resources.

## 1. Recommended first-launch path

```text
Home
├── Our Story
│   └── SHOP Hub
├── SHOP Hub
│   └── Collection
│       └── Product
└── Journal
    └── From Image to Dimension
        ├── Contemporary Wall Art
        └── Rooted in Light

Help
├── FAQ
├── Policy summaries / links
└── Contact
```

## 2. Relationship map

| Source | Target | Purpose | Binding method | Initial status |
|---|---|---|---|---|
| Home | Our Story | Explain the product idea | Existing homepage Story CTA / link | Keep existing until visual phase |
| Home | SHOP Hub | Begin product discovery | Hero or collection CTA to `/collections` after Hub is available in live theme | Pending live-route timing |
| SHOP Hub | 16 Collections | Browse by Style, Subject and Room | Main menu hierarchy read by `rilavere-shop-index` | Ready; menu-driven |
| Collection | Products | Browse matching products | Shopify automatic Collection membership | Ready |
| Our Story | SHOP Hub | Move from brand logic to products | `explore_more` CTA to `/collections` | Approved copy; bind during content implementation |
| Journal Hub | Seed Article | Give Journal one real launch story | Featured Article picker in `rilavere-journal-index` | Pending Article creation |
| Journal Hub | Behind the Art category | Activate one real category | Article tag exactly `Behind the Art` | Ready after Article publication |
| Journal Hub | Guides / Inspiration | Avoid fake categories | No Article tags yet | Hidden |
| Seed Article | Contemporary Wall Art | Continue from knowledge to discovery | `rilavere-article-links` Collection picker | Recommended for first and only Article |
| Seed Article | Rooted in Light | Show one concrete dimensional example | `rilavere-article-links` Product picker | Recommended for first and only Article |
| Seed Article | Related Article | Avoid fake or self-linking content | Leave Related Article picker blank | Hidden |
| Rooted in Light | Seed Article | Return from Product to knowledge | Product `rilavere.behind_the_art` Article reference | Recommended after Article exists; separate Product data approval required |
| Help | FAQ | Answer common questions on the same resource | Shopify Help Page body + approved topic summary | Ready after copy approval |
| Help | Shipping / Returns | Summarize policy and provide full-policy access | Summary in Help topic; policy URLs in Help Page body | Pending Policy publication |
| Help | Contact | Escalate unresolved support questions | Order Support Page picker or Page body link to `/pages/contact` | Ready after Help Page exists |
| Contact | Help | Direct visitors to self-service answers | `rilavere-page-links` Page picker | Ready after Help Page exists |
| Contact | Policies | Avoid duplicating policy text | Route through Help; optional plain links in Contact Page body | Pending Policy publication |
| Footer | Our Story / Contact / Help | Persistent global support and brand navigation | Existing Footer Page lookup and selected menu | Pending Page visibility / menu review |
| Footer | Policies | Persistent legal access | `shop.policies` dynamic links | Ready after Shopify Policies are published |

## 3. Current template limitations

### Collection Guide is global, not per Collection

`templates/collection.json` uses one shared `rilavere-collection-guide` Section setting. Selecting the seed Article would show the same Article on all 16 default Collections.

**Launch decision:** Keep Collection Guide hidden. Do not bind the Behind the Art seed Article as a universal Guide.

**Future options:**

- add Collection metafields for related Guide and related Collections, then use dynamic sources; or
- create alternate Collection templates only where deeper editorial content is justified.

### Related Collections are also global

The current `rilavere-featured-collections` blocks live in the shared default Collection template. Any selected Collections would repeat on all 16 Collections.

**Launch decision:** Keep Related Collections hidden rather than show generic recommendations everywhere.

### Article relationships are global to the default Article template

The current Article template uses one Product picker, one Collection picker and one Related Article picker. With only one Article, selecting Rooted in Light and Contemporary Wall Art is safe. After a second Article is published, the same links would repeat unless the architecture changes.

**Before publishing Article 2:** Add per-Article metafields / dynamic sources or create a suitable alternate Article template.

### Help and Contact link pickers accept Shopify Pages, not Policies

`rilavere-help-index` and `rilavere-page-links` can select Page resources only. Shopify Policy resources cannot be selected through those current pickers.

**Launch decision:**

- show approved policy summaries in Help topic blocks;
- place full Shopify Policy URLs in the Help Page body after policies are published;
- link Contact to the Help Page; and
- rely on dynamic Footer policy links for persistent legal navigation.

## 4. Email replacement map

| Surface | Current / historical value | Approved value | Implementation status |
|---|---|---|---|
| Policy drafts | `info@rilavere.com` | `support@rilavere.com` | Updated in content source |
| Contact template default | `info@rilavere.com` | `support@rilavere.com` | Pending theme implementation |
| Contact contract test | `info@rilavere.com` | `support@rilavere.com` | Pending theme implementation |
| Theme Editor Contact resource | May retain old saved value | `support@rilavere.com` | Pending remote read / save |
| Shopify customer-facing contact email | Not reverified in this content task | `support@rilavere.com` | Pending Admin review |
| Shopify sender email | Not reverified in this content task | Confirm separately before email campaigns | Pending Admin review |

Historical handoff documents keep the old value as a dated record and are not rewritten.

## 5. Safe binding sequence

1. Approve Journal, Help/FAQ and Contact copy.
2. Publish or save the four Shopify Policies only after final review and Effective Date insertion.
3. Create one real Article with tag `Behind the Art`.
4. Set it as the Journal featured Article.
5. For the single launch Article, select `Contemporary Wall Art` and `Rooted in Light` in Article relationships.
6. Create / update the hidden Help resource with approved summaries and policy URLs.
7. Update Contact copy and link Contact to Help.
8. Replace Contact email defaults and tests with `support@rilavere.com`.
9. Keep Collection Guide and Related Collections hidden.
10. Read back Theme Editor JSON, run tests and Theme Check, and confirm the target theme remains unpublished.

## 6. Explicit non-actions

- Do not publish the theme.
- Do not change the live SHOP menu to `/collections` yet.
- Do not create filler Guides, Inspiration posts, Related Articles, Collection Guides or Related Collections.
- Do not duplicate Shopify Policy bodies inside Help or Contact.
- Do not update Product Facts as part of this relationship task.

