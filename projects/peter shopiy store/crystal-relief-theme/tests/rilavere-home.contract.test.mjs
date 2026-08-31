import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const themeRoot = join(import.meta.dirname, '..');
const read = (path) => readFileSync(join(themeRoot, path), 'utf8');

const customSections = [
  'sections/rilavere-hero.liquid',
  'sections/rilavere-brand-origin.liquid',
  'sections/rilavere-discovery-index.liquid',
  'sections/rilavere-relief-story.liquid',
  'sections/rilavere-art-finder.liquid',
];

const runtimeBrandAssets = [
  'assets/rilavere-primary-logo.svg',
  'assets/rilavere-primary-mark.svg',
  'assets/rilavere-original-seal.svg',
  'assets/rilavere-primary-original-lockup.svg',
];

test('homepage uses the approved v2 conversion-first order', () => {
  const template = JSON.parse(read('templates/index.json'));
  const types = template.order.map((id) => template.sections[id].type);

  assert.deepEqual(types, [
    'rilavere-hero',
    'rilavere-brand-origin',
    'featured-collection',
    'rilavere-reviews',
    'rilavere-art-finder',
    'rilavere-concept-video',
    'rilavere-shop-by',
    'rilavere-new-arrivals',
    'rilavere-featured-collections',
    'newsletter',
    'rilavere-brand-story',
    'rilavere-trust-band',
  ]);
});

const v2Sections = [
  'sections/rilavere-reviews.liquid',
  'sections/rilavere-concept-video.liquid',
  'sections/rilavere-shop-by.liquid',
  'sections/rilavere-new-arrivals.liquid',
  'sections/rilavere-featured-collections.liquid',
  'sections/rilavere-brand-story.liquid',
  'sections/rilavere-trust-band.liquid',
];

for (const file of v2Sections) {
  test(file + ' exposes valid Shopify schema', () => {
    const source = read(file);
    const match = source.match(/{% schema %}([\s\S]*?){% endschema %}/);
    assert.ok(match, file + ' must contain schema');
    const schema = JSON.parse(match[1]);
    assert.ok(schema.name);
    assert.ok(Array.isArray(schema.presets));
  });
}

test('custom Shopify Section names stay within the 25-character limit', () => {
  for (const file of [...customSections, ...v2Sections]) {
    const source = read(file);
    const match = source.match(/{% schema %}([\s\S]*?){% endschema %}/);
    const schema = JSON.parse(match[1]);
    assert.ok(schema.name.length <= 25, file + ' schema name is too long');
  }
});

for (const file of customSections) {
  test(file + ' exposes valid Shopify schema', () => {
    const source = read(file);
    const match = source.match(/{% schema %}([\s\S]*?){% endschema %}/);

    assert.ok(match, file + ' must contain a schema block');
    const schema = JSON.parse(match[1]);
    assert.ok(schema.name, file + ' must name its schema');
    assert.ok(Array.isArray(schema.presets), file + ' must expose a preset');
  });
}

test('runtime brand assets are transparent SVG derivatives', () => {
  for (const file of runtimeBrandAssets) {
    assert.ok(existsSync(join(themeRoot, file)), file + ' must exist');
    const source = read(file);

    assert.match(source, /^<svg\b/);
    assert.match(source, /viewBox=/);
    assert.doesNotMatch(source, /<rect[^>]+fill=["']#f6f1e7["']/i);
  }
});

test('Shopify upload ignores source worktrees and local tests', () => {
  const ignore = read('.shopifyignore');

  assert.match(ignore, /^\.worktrees\/\*\*$/m);
  assert.match(ignore, /^\.impeccable\/\*\*$/m);
  assert.match(ignore, /^tests\/\*\*$/m);
  assert.match(ignore, /^FRONTEND_DESIGN_WORKFLOW\.md$/m);
});

test('header follows Rilavere v0.1 logo hierarchy', () => {
  const header = read('sections/header.liquid');
  const layout = read('layout/theme.liquid');

  assert.match(header, /rilavere-primary-logo\.svg/);
  assert.match(header, /rilavere-primary-mark\.svg/);
  assert.doesNotMatch(header, /rilavere-primary-original-lockup\.svg/);
  assert.match(layout, /rilavere-primary-mark\.svg/);
  assert.doesNotMatch(header, /settings\.logo != blank/);
  assert.doesNotMatch(layout, /settings\.favicon != blank/);
});

test('brand logo sizing is global and homepage uses persistent half-height pinning', () => {
  const layout = read('layout/theme.liquid');
  const brandCss = read('assets/rilavere-brand.css');
  const homeCss = read('assets/rilavere-home.css');
  const pinning = read('assets/rilavere-header-pinning.js');
  const headerGroup = JSON.parse(read('sections/header-group.json'));

  assert.match(layout, /'rilavere-brand\.css' \| asset_url \| stylesheet_tag/);
  assert.match(layout, /rilavere-header-pinning\.js/);
  assert.match(brandCss, /\.rilavere-header-brand__logo/);
  assert.match(brandCss, /\.rilavere-header-brand__mark/);
  assert.match(brandCss, /\.header__menu-item[\s\S]*font-size:\s*1\.6rem/);
  assert.match(brandCss, /@media screen and \(min-width: 990px\) and \(max-width: 1099px\)[\s\S]*font-size:\s*1\.55rem/);
  assert.match(brandCss, /@media screen and \(min-width: 990px\) and \(max-width: 1099px\)[\s\S]*white-space:\s*nowrap/);
  assert.match(brandCss, /\.header__active-menu-item[\s\S]*var\(--rilavere-amber/);
  assert.match(homeCss, /\.section-header\.rilavere-header-pinned/);
  assert.match(pinning, /headerHeight \* 0\.5/);
  assert.match(pinning, /rilavere-header-pinned/);
  assert.match(pinning, /shopify:section:load/);
  assert.doesNotMatch(pinning, /shopify-section-header-hidden/);
  assert.equal(headerGroup.sections.header.settings.sticky_header_type, 'none');
});

test('hero removes the provenance seal and owns the only homepage H1', () => {
  const hero = read('sections/rilavere-hero.liquid');
  const header = read('sections/header.liquid');
  const template = JSON.parse(read('templates/index.json'));

  assert.doesNotMatch(hero, /rilavere-original-seal\.svg/);
  assert.doesNotMatch(hero, /rilavere-primary-original-lockup\.svg/);
  assert.doesNotMatch(hero, /"id": "show_seal"/);
  assert.equal(template.sections.rilavere_hero.settings.show_seal, undefined);
  assert.match(hero, /"type": "image_picker"/);
  assert.match(hero, /fetchpriority: 'high'/);
  assert.match(hero, /loading: 'eager'/);
  assert.match(hero, /section\.settings\.primary_link/);
  assert.match(hero, /section\.settings\.secondary_link/);
  assert.equal(template.sections.rilavere_hero.settings.secondary_link, '#RilavereRelief');
  assert.match(read('sections/rilavere-concept-video.liquid'), /id="RilavereRelief"/);
  assert.doesNotMatch(hero, /Bag\s+0/);
  assert.doesNotMatch(hero, /CRYSTAL\s*\/\s*RELIEF/);
  assert.match(hero, /<h1\b/);
  assert.doesNotMatch(header, /<h1 class="header__heading">/);
});

test('runtime homepage copy avoids unsupported origin and material claims', () => {
  const sources = [
    read('templates/index.json'),
    ...customSections.map(read),
    ...v2Sections.map(read),
    read('sections/footer.liquid'),
  ].join('\n');

  assert.doesNotMatch(
    sources,
    /\b(?:EST\.?|FIRST|1ST|THE ORIGINAL|WORLD['’]S FIRST|invented by)\b/i,
  );
  assert.doesNotMatch(
    sources,
    /\b(?:natural crystal|gemstone|certified|best-selling)\b/i,
  );
});

test('brand origin section explains ORIGINAL as Rilavere provenance', () => {
  const source = read('sections/rilavere-brand-origin.liquid');

  assert.match(source, /id="RilavereOrigin"/);
  assert.match(source, /authentic Rilavere provenance/i);
  assert.match(source, /rilavere-original-seal\.svg/);
});

test('discovery index exposes four configurable valid-link blocks', () => {
  const source = read('sections/rilavere-discovery-index.liquid');
  const match = source.match(/{% schema %}([\s\S]*?){% endschema %}/);
  const schema = JSON.parse(match[1]);

  assert.equal(schema.max_blocks, 4);
  assert.ok(schema.blocks[0].settings.some((setting) => setting.id === 'link'));
  assert.ok(schema.blocks[0].settings.some((setting) => setting.id === 'image'));
  assert.match(source, /block\.settings\.link != blank/);
  assert.match(source, /loading: 'lazy'/);
});

test('relief story uses replaceable real-detail imagery and observable copy', () => {
  const source = read('sections/rilavere-relief-story.liquid');

  assert.equal((source.match(/"type": "image_picker"/g) ?? []).length, 2);
  assert.match(source, /rilavere-relief-detail\.webp/);
  assert.match(source, /rilavere-relief-angle\.webp/);
  assert.match(source, /Raised glossy details catch surrounding light/i);
  assert.match(source, /loading: 'lazy'|loading="lazy"/);
});

test('Dawn commerce and navigation hooks remain present', () => {
  const header = read('sections/header.liquid');
  const collection = read('sections/featured-collection.liquid');
  const layout = read('layout/theme.liquid');

  assert.match(header, /render 'header-search'/);
  assert.match(header, /routes\.cart_url/);
  assert.match(header, /cart\.item_count/);
  assert.match(collection, /section\.settings\.collection\.products/);
  assert.match(collection, /render 'card-product'/);
  assert.match(layout, /content_for_header/);
  assert.match(layout, /content_for_layout/);
});

test('featured collection adds an opt-in editorial mode without generic eyebrow chrome', () => {
  const source = read('sections/featured-collection.liquid');

  assert.match(source, /section\.settings\.layout_style == 'rilavere_editorial'/);
  assert.match(source, /"id": "layout_style"/);
  assert.doesNotMatch(source, /"id": "eyebrow"/);
  assert.match(source, /render 'card-product'/);
  assert.match(
    source,
    /section\.settings\.layout_style == 'rilavere_editorial'[\s\S]*assign lazy_load = true/,
  );
  assert.match(source, /RilavereFeaturedPieces/);
});

test('header and footer groups remove Dawn placeholder content', () => {
  const headerGroup = JSON.parse(read('sections/header-group.json'));
  const footerGroup = JSON.parse(read('sections/footer-group.json'));

  assert.deepEqual(headerGroup.order, ['header']);
  assert.equal(headerGroup.sections.header.settings.transparent_on_home, true);
  assert.equal(headerGroup.sections.header.settings.sticky_header_type, 'none');
  assert.equal(footerGroup.sections.footer.settings.newsletter_enable, false);
  assert.equal(footerGroup.sections.footer.settings.color_scheme, 'scheme-4');
  assert.equal(footerGroup.sections.footer.settings.payment_enable, true);
  assert.equal(footerGroup.sections.footer.settings.show_social, false);
  assert.equal(footerGroup.sections.footer.blocks.brand.settings.use_rilavere_identity, true);
  assert.match(read('sections/footer.liquid'), /rilavere-primary-logo-light\.svg/);
});

test('homepage styles include visible focus and reduced-motion handling', () => {
  const css = read('assets/rilavere-home.css');

  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.rilavere-button\s*\{[^}]*box-sizing:\s*border-box/s);
  assert.match(css, /\.rilavere-hero__content\s*\{[^}]*box-sizing:\s*border-box/s);
  assert.match(css, /touch-action:\s*manipulation/);
  assert.match(css, /scroll-margin-top:\s*calc\(var\(--header-height,\s*8\.4rem\)\s*\+\s*1\.6rem\)/);
  assert.match(css, /safe-area-inset-(?:top|bottom)/);
  assert.match(css, /overflow-wrap:\s*anywhere/);
  assert.match(css, /rilavere-hero-content 500ms/);
  assert.doesNotMatch(css, /clip-path:|(?:^|\n)\s*filter:\s*blur/);
  assert.doesNotMatch(css, /animation-delay:/);
  assert.match(css, /@media screen and \(min-width: 990px\)[\s\S]*\.rilavere-hero h1[\s\S]*white-space:\s*nowrap/);
  assert.match(css, /\.rilavere-hero .*\.rilavere-button::after/);
  assert.match(css, /\.rilavere-hero .*\.rilavere-button::before/);
  assert.match(css, /inset 0 1px 0/);
  assert.match(css, /inset 0 -2px 0/);
  assert.match(css, /\.rilavere-origin\s*\{[^}]*padding:\s*clamp\(4\.4rem,[^,]+,\s*5\.6rem\)/s);
  assert.match(css, /\.rilavere-origin\s*\{[^}]*min-height:\s*clamp\(32rem,\s*25vw,\s*40rem\)/s);
  assert.match(css, /\.rilavere-origin\s*\{[^}]*align-items:\s*center/s);
  assert.match(css, /\.rilavere-origin__seal\s*\{[^}]*22rem/s);
});

test('homepage preloads brand fonts and sets a browser theme color', () => {
  const layout = read('layout/theme.liquid');

  assert.match(layout, /rilavere-marcellus\.ttf/);
  assert.match(layout, /rilavere-karla\.ttf/);
  assert.match(layout, /preload_tag:/);
  assert.match(layout, /name="theme-color"[^>]+#111111/);
});

test('redistributed Rilavere fonts include their OFL notices', () => {
  assert.ok(existsSync(join(themeRoot, 'assets/OFL-Rilavere-Marcellus.txt')));
  assert.ok(existsSync(join(themeRoot, 'assets/OFL-Rilavere-Karla.txt')));
});

test('homepage runtime stays isolated from paused SEO and GEO work', () => {
  assert.equal(existsSync(join(themeRoot, 'templates/robots.txt.liquid')), false);
  assert.doesNotMatch(read('templates/index.json'), /FAQPage|Organization|ProductGroup/);
});

test('shipping raster assets have explicit provenance records', () => {
  const provenance = JSON.parse(read('assets/rilavere-asset-provenance.json'));
  const filenames = provenance.assets.map((asset) => asset.filename);

  const required = [
    'rilavere-life-tree-hero.webp',
    'rilavere-relief-detail.webp',
    'rilavere-relief-angle.webp',
    'rilavere-primary-logo-light.svg',
    'rilavere-concept-film-v1.mp4',
    'rilavere-concept-film-poster.webp',
    'rilavere-preview-buffalo.webp',
    'rilavere-preview-cardinal.webp',
    'rilavere-preview-owl.webp',
    'rilavere-preview-holiday.webp',
    'rilavere-preview-lighthouse.webp',
    'rilavere-preview-mermaid.webp',
  ];
  for (const filename of required) assert.ok(filenames.includes(filename), filename + ' must have provenance');
  assert.match(provenance.assets[0].origin, /imagegen/i);
  assert.match(provenance.assets[1].source, /cadac025/);
  assert.match(provenance.assets[2].source, /667a75e0/);
});

test('Selected Pieces uses Dawn collection cards and desktop sliding', () => {
  const template = JSON.parse(read('templates/index.json'));
  const selected = template.sections.selected_pieces;
  const source = read('sections/featured-collection.liquid');
  assert.equal(selected.type, 'featured-collection');
  assert.equal(selected.settings.layout_style, 'rilavere_rail');
  assert.equal(selected.settings.enable_desktop_slider, true);
  assert.equal(selected.settings.swipe_on_mobile, true);
  assert.match(source, /render 'card-product'/);
  assert.match(source, /request\.design_mode/);
  assert.match(source, /all_products_count == 0/);
  assert.match(source, /layout_style == 'rilavere_rail'[\s\S]*assign lazy_load = true/);
});

test('reviews never ship authored placeholder testimonials', () => {
  const source = read('sections/rilavere-reviews.liquid');
  assert.match(source, /request\.design_mode/);
  assert.match(source, /review_count/);
  assert.match(source, /approved_for_publication/);
  assert.match(source, /source_url != blank/);
  assert.match(source, /source_label \| default: 'Source'/);
  assert.doesNotMatch(source, /Natalie|Margaret|Beautiful canvases|Fast delivery/);
});

test('Art Finder owns Subject, Mood, and Format without fake counts', () => {
  const source = read('sections/rilavere-art-finder.liquid');
  const script = read('assets/rilavere-art-finder.js');
  const template = JSON.parse(read('templates/index.json'));
  assert.match(source, /data-group="subject"/);
  assert.match(source, /data-group="mood"/);
  assert.match(source, /data-group="format"/);
  assert.match(source, /filter\.p\.m\.custom\.subject/);
  assert.match(source, /section\.settings\.enable_matching/);
  assert.match(script, /buildFinderUrl/);
  assert.match(script, /dataset\.enabled/);
  assert.equal(template.sections.rilavere_art_finder.settings.enable_matching, false);
  assert.match(source, /Browse all pieces/);
  assert.match(source, /section\.settings\.enable_matching or request\.design_mode/);
  assert.match(source, /section\.settings\.pending_text/);
  assert.doesNotMatch(source, /Show\s+\d+|results? count/i);
});

test('concept video requires a Rilavere derivative and reduced-motion controller', () => {
  const source = read('sections/rilavere-concept-video.liquid');
  const script = read('assets/rilavere-concept-video.js');
  const provenance = JSON.parse(read('assets/rilavere-asset-provenance.json'));
  assert.match(source, /section\.settings\.video/);
  assert.match(source, /playsinline/);
  assert.match(source, /data-video-toggle/);
  assert.match(source, /role="group"/);
  assert.match(source, /aria-describedby/);
  assert.match(source, /Play film/);
  assert.match(script, /Pause film/);
  assert.doesNotMatch(source, /autoplay:\s*true/);
  assert.doesNotMatch(source, /<video[^>]*\sautoplay\b/);
  assert.match(script, /prefers-reduced-motion/);
  assert.match(script, /IntersectionObserver/);
  assert.match(script, /isIntersecting/);
  assert.match(script, /userOverride/);
  assert.ok(provenance.assets.some((asset) => asset.filename === 'rilavere-concept-film-v1.mp4'));
});

test('size and colour discovery exposes approved groups', () => {
  const source = read('sections/rilavere-shop-by.liquid');
  const template = JSON.parse(read('templates/index.json'));
  const section = template.sections.rilavere_shop_by;
  const blocks = section.block_order.map((id) => section.blocks[id].settings);
  assert.match(source, /role="tablist"/);
  assert.match(source, /rilavere-tabs\.js/);
  assert.deepEqual(blocks.filter((item) => item.group === 'size').map((item) => item.label), ['Small', 'Medium', 'Large', 'Statement']);
  assert.deepEqual(blocks.filter((item) => item.group === 'colour').map((item) => item.label), ['Warm Neutrals', 'Blue & Teal', 'Green', 'Red & Amber', 'Black & White', 'Multicolour']);
  assert.match(source, /block\.settings\.group == 'size' and request\.design_mode/);
  assert.match(source, /block\.settings\.group == 'colour' and request\.design_mode/);
  assert.match(source, /size_link_count/);
  assert.match(source, /colour_link_count/);
});

test('New Arrivals separates preview images from live product cards', () => {
  const source = read('sections/rilavere-new-arrivals.liquid');
  assert.match(source, /source_mode == 'preview'/);
  assert.match(source, /source_mode == 'collection'/);
  assert.match(source, /render 'card-product'/);
  assert.doesNotMatch(source, /\$\d|USD|Sold out/);
  assert.match(source, /tabindex="0"/);
  assert.match(source, /all_products_count == 0/);
});

test('Featured Collections uses the approved six subjects', () => {
  const template = JSON.parse(read('templates/index.json'));
  const section = template.sections.rilavere_featured_collections;
  const labels = section.block_order.map((id) => section.blocks[id].settings.label);
  assert.deepEqual(labels, ['Tree of Life', 'Nature & Wildlife', 'Coastal & Ocean', 'Holiday & Winter', 'Fantasy & Myth', 'Western & Americana']);
  assert.match(read('sections/rilavere-featured-collections.liquid'), /block\.settings\.collection\.url/);
  assert.match(read('sections/rilavere-featured-collections.liquid'), /"id": "collection"/);
  assert.match(read('sections/rilavere-featured-collections.liquid'), /collection_count/);
});

test('trust band uses only approved Rilavere statements', () => {
  const template = JSON.parse(read('templates/index.json'));
  const section = template.sections.rilavere_trust_band;
  const labels = section.block_order.map((id) => section.blocks[id].settings.label);
  assert.deepEqual(labels, ['ORIGINAL RILAVERE PROVENANCE', 'DIMENSIONAL RELIEF SURFACE', 'SHAPED BY LIGHT & COLOR', 'CHECKOUT POWERED BY SHOPIFY']);
});

test('dark video surfaces use an unmodified light Logo derivative', () => {
  const source = read('assets/rilavere-primary-logo-light.svg');
  assert.match(source, /^<svg\b/);
  assert.match(source, /#fcf8f1/i);
  assert.doesNotMatch(source, /VITREORA/i);
});

test('Kevin preview derivatives stay below 300 KB each', () => {
  const previews = [
    'rilavere-preview-buffalo.webp',
    'rilavere-preview-cardinal.webp',
    'rilavere-preview-owl.webp',
    'rilavere-preview-holiday.webp',
    'rilavere-preview-lighthouse.webp',
    'rilavere-preview-mermaid.webp',
  ];
  for (const filename of previews) {
    assert.ok(statSync(join(themeRoot, 'assets', filename)).size <= 300_000, filename + ' exceeds 300 KB');
  }
});

test('Footer defaults avoid duplicate menus and duplicate social output', () => {
  const footerGroup = JSON.parse(read('sections/footer-group.json'));
  const footer = footerGroup.sections.footer;
  assert.deepEqual(footer.block_order, ['brand', 'explore']);
  assert.equal(footer.blocks.brand.settings.show_social, true);
  assert.equal(footer.settings.show_social, false);
});
