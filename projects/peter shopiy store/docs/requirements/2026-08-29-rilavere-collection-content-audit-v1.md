# Rilavere Collection Content Audit v1

**Status:** Internal review draft  
**Date:** 2026-08-29  
**Scope:** Copy audit for the 16 automatic Collections already present in Shopify  
**Rule:** Keep concise, accurate descriptions. Do not add long SEO blocks or unverified material claims.

## 1. Audit conclusion

The current Collection descriptions are already concise and structurally sound. Nine can remain unchanged. Seven should be refined to reduce repetition, distinguish Style from Subject, or remove language that could be mistaken for a product-material claim.

The local `collection-matrix-v1.json` contains historical `publish: false` fields from the creation workflow. This copy audit does not change the later verified Shopify publication status.

## 2. Recommended Collection descriptions

### 1. Wildlife Wall Art

**Handle:** `wildlife-wall-art`  
**Decision:** Keep  
**English:** Discover dimensional wildlife artwork that brings feathers, fur, movement, and natural habitats into relief.  
**中文：** 探索立体野生动物艺术，让羽毛、皮毛、动态和自然栖息环境在浮雕表面中显现。

### 2. Wall Art for Bedrooms

**Handle:** `wall-art-for-bedrooms`  
**Decision:** Refine  
**English:** Explore dimensional artwork chosen for bedrooms, where calm colour, personal subjects, and layered detail reward a closer look.  
**中文：** 探索适合卧室的立体艺术作品，让平静色彩、个人化主题与层次细节值得被慢慢观看。

### 3. Holiday Wall Art

**Handle:** `holiday-wall-art`  
**Decision:** Keep  
**English:** Discover dimensional holiday artwork filled with winter colour, festive detail, and seasonal atmosphere.  
**中文：** 探索充满冬日色彩、节日细节与季节氛围的立体节日艺术。

### 4. Landscape Wall Art

**Handle:** `landscape-wall-art`  
**Decision:** Keep  
**English:** Explore dimensional landscapes spanning forests, prairies, mountains, water, and changing skies.  
**中文：** 探索涵盖森林、草原、山峦、水面与变化天空的立体风景作品。

### 5. Wall Art for Living Rooms

**Handle:** `wall-art-for-living-rooms`  
**Decision:** Refine  
**English:** Discover dimensional artwork selected to create a focal point in living rooms, with surfaces that change as daylight and viewing angle shift.  
**中文：** 探索适合作为客厅视觉焦点的立体艺术，让作品表面随着日光和观看角度发生变化。

### 6. Wall Art for Offices

**Handle:** `wall-art-for-offices`  
**Decision:** Keep  
**English:** Explore dimensional artwork suited to offices, studies, and focused personal workspaces.  
**中文：** 探索适合办公室、书房和专注型个人工作空间的立体艺术。

### 7. Wall Art for Dining Rooms

**Handle:** `wall-art-for-dining-rooms`  
**Decision:** Keep  
**English:** Discover dimensional artwork suited to dining rooms, shared tables, and warm gathering spaces.  
**中文：** 探索适合餐厅、共享餐桌与温暖聚会空间的立体艺术。

### 8. Wall Art for Entryways

**Handle:** `wall-art-for-entryways`  
**Decision:** Keep  
**English:** Explore dimensional artwork chosen to create a clear first impression in entryways and halls.  
**中文：** 探索适合玄关与走廊的立体艺术，为进入空间的第一眼建立清晰印象。

### 9. Contemporary Wall Art

**Handle:** `contemporary-wall-art`  
**Decision:** Keep  
**English:** Explore contemporary dimensional artwork with clear composition, expressive surfaces, and modern colour.  
**中文：** 探索拥有清晰构图、富有表现力的表面与现代色彩的当代立体艺术。

### 10. Rustic Wall Art

**Handle:** `rustic-wall-art`  
**Decision:** Refine  
**English:** Discover dimensional rustic artwork shaped by natural landscapes, weathered architecture, and grounded colour.  
**中文：** 探索由自然风景、岁月感建筑与沉稳色彩构成的立体乡村风格艺术。

### 11. Botanical Wall Art

**Handle:** `botanical-wall-art`  
**Decision:** Refine  
**English:** Explore dimensional artwork where leaves, flowers, and organic lines shape the overall composition.  
**中文：** 探索以叶片、花朵和有机线条构成整体画面的立体植物风格艺术。

### 12. Coastal Style Wall Art

**Handle:** `coastal-style-wall-art`  
**Decision:** Refine  
**English:** Discover dimensional artwork with airy colour, relaxed composition, and a calm coastal character.  
**中文：** 探索拥有轻盈色彩、舒展构图与平静海岸气质的立体艺术。

### 13. Floral & Botanical Wall Art

**Handle:** `floral-botanical-wall-art`  
**Decision:** Refine  
**English:** Discover dimensional artwork centred on flowers, leaves, branches, and garden subjects brought forward in relief.  
**中文：** 探索以花朵、叶片、枝条和花园主题为中心，并通过浮雕向前显现的立体艺术。

### 14. Coastal Scene Wall Art

**Handle:** `coastal-scenes-wall-art`  
**Decision:** Refine  
**English:** Explore dimensional seascapes, shorelines, lakes, lighthouses, and maritime views shaped by water and changing light.  
**中文：** 探索由水面与变化光线塑造的立体海景、岸线、湖泊、灯塔与航海主题画面。

### 15. Traditional Wall Art

**Handle:** `traditional-wall-art`  
**Decision:** Keep  
**English:** Explore dimensional artwork rooted in familiar scenes, seasonal traditions, and enduring visual themes.  
**中文：** 探索植根于熟悉场景、季节传统与经典视觉主题的立体艺术。

### 16. Architecture Wall Art

**Handle:** `architecture-wall-art`  
**Decision:** Keep  
**English:** Explore dimensional artwork featuring churches, lighthouses, homes, and other built landmarks.  
**中文：** 探索以教堂、灯塔、住宅和其他建筑地标为主题的立体艺术。

## 3. Implementation notes

- Update only the seven Collections marked `Refine`; leave the nine `Keep` descriptions unchanged.
- Descriptions remain one short paragraph owned by the Shopify Collection object.
- Do not include material construction, shipping, returns, size or made-to-order claims in Collection descriptions.
- Do not append keyword lists or long SEO paragraphs below the product grid.
- Do not bind the first Behind the Art article as a Collection Guide across the shared default Collection template.

