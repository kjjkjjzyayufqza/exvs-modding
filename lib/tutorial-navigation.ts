import type * as PageTree from 'fumadocs-core/page-tree';
import type { categories } from './community.mjs';
import { docsRoute } from './shared';

type Locale = 'en' | 'zh' | 'ja';
type LocalizedText = Readonly<Record<Locale, string>>;

interface TutorialCategoryDefinition {
  id: (typeof categories)[number] | 'other';
  label: LocalizedText;
  description: LocalizedText;
  slugs: readonly string[];
}

export const tutorialCategories = [
  {
    id: 'setup',
    label: { en: 'Setup and workspace', zh: '環境設定與工作區', ja: 'セットアップとワークスペース' },
    description: {
      en: 'Set up workspaces, manage paths and resource aliases, and repack selected files.',
      zh: '設定工作區、路徑與資源別名，並重新打包指定檔案。',
      ja: 'ワークスペース、パス、リソースの別名を設定し、対象ファイルを再パックします。',
    },
    slugs: [
      'batch-initialize-exvs2-workspace',
      'find-unit-files',
      'open-exvs-common-workspace',
      'resource-registry-alias',
      'look-up-resource-hash',
      'promote-registry-alias',
      'ps4-workspace-sidebar-and-layout',
      'keep-the-app-language',
      'edit-one-raw-setting',
      'generate-template-json',
      'move-legacy-navi-workspace-pack',
      'repack-selected-workspace-packs',
    ],
  },
  {
    id: 'models',
    label: { en: 'Unit models, Shell IDs and FBX', zh: '機體模型、Shell ID 與 FBX', ja: '機体モデル、Shell ID、FBX' },
    description: {
      en: 'Add or replace models, link a model pack, and exchange FBX or DAE files.',
      zh: '新增或替換模型、連結模型包，以及匯入或匯出 FBX 與 DAE。',
      ja: 'モデルの追加や置き換え、モデルパックの参照設定、FBX や DAE の入出力。',
    },
    slugs: [
      'register-model-shell',
      'replace-model-fbx',
      'add-unit-model-from-fbx',
      'add-unit-model-from-dae',
      'replace-model-from-folder',
      'copy-model-pack-to-new-character-id',
      'model-round-trip',
      'export-unit-model-fbx',
      'export-fbx-name-map',
      'remove-unit-model',
      'preview-loose-unit-models',
      'save-unit-preview-scene-config',
      'migrate-unit-model-metadata',
    ],
  },
  {
    id: 'tables',
    label: { en: 'JNTTBL, Shell and Param tables', zh: 'JNTTBL、Shell 與 Param 表格', ja: 'JNTTBL、Shell、Param テーブル' },
    description: {
      en: 'Edit bone bindings, asset links, helper constraints, or a single Param value.',
      zh: '編輯骨架綁定、資產連結、輔助約束或單一 Param 數值。',
      ja: 'ボーンの参照、アセットのリンク、補助拘束、Param の値を編集します。',
    },
    slugs: [
      'edit-model-tables',
      'copy-character-id-links',
      'edit-striker-slot',
      'edit-character-cost',
      'character-cost-row-lifecycle',
      'weapon-ammo',
      'edit-speed-param',
      'edit-grap-param-field',
      'edit-chr-sys-param',
      'transfer-param-entry-json',
      'edit-effect-project-param',
      'edit-vernier-param',
      'check-and-edit-vernier-binding',
      'repoint-hitgroup-reference',
      'edit-interaction-visual-class',
      'edit-bullet-visual-scale',
      'copy-projectile-depiction',
      'edit-model-helper-constraints',
    ],
  },
  {
    id: 'materials',
    label: { en: 'Materials and textures', zh: '材質與貼圖', ja: 'マテリアルとテクスチャ' },
    description: {
      en: 'Edit NUMATB profiles, assign textures, and convert or export NUTEXB.',
      zh: '編輯 NUMATB 配置、指定貼圖，以及轉換或匯出 NUTEXB。',
      ja: 'NUMATB の設定、テクスチャの割り当て、NUTEXB への変換や書き出し。',
    },
    slugs: [
      'recolor',
      'edit-material-mapping',
      'edit-unit-material-profile',
      'edit-paired-numatb-material',
      'create-unit-numatb-template',
      'edit-standalone-numatb',
      'image-to-nutexb',
      'batch-image-to-nutexb',
      'add-and-export-unit-textures',
      'remove-unused-unit-texture',
      'replace-shared-scene-texture',
      'assign-scene-texture-from-png',
      'read-fhm2d-images',
    ],
  },
  {
    id: 'motion',
    label: { en: 'Motion, cameras and effects', zh: '動作、攝影機與特效', ja: 'モーション、カメラ、エフェクト' },
    description: {
      en: 'Preview, trim and exchange animation clips, pose a joint, and copy an effect.',
      zh: '預覽、裁切或交換動畫片段，調整關節姿勢與複製特效。',
      ja: 'アニメーションクリップの確認・トリム・入出力、関節のポーズ調整、エフェクトの複製。',
    },
    slugs: [
      'preview-unit-motion',
      'exchange-unit-motion-fbx',
      'batch-export-unit-motion-fbx',
      'control-unit-motion-playback',
      'trim-retime-unit-motion',
      'manage-motion-folder',
      'add-motion-bundle',
      'edit-motion-bundle',
      'inspect-motion-folder-inventory',
      'reset-reload-unit-motion',
      'inspect-unit-motion-bones',
      'attach-preview-models',
      'preview-multi-model-motion-bundle',
      'pose-unit-preview-joint',
      'overwrite-single-motion-clip',
      'preview-camera-clip-and-edit-fov',
      'exchange-ob-camera-clip-json',
      'copy-ob-effect-between-folders',
    ],
  },
  {
    id: 'scenes',
    label: { en: 'Stages and scene editing', zh: '關卡與場景編輯', ja: 'ステージとシーン編集' },
    description: {
      en: 'Open maps, place or replace objects, and adjust lights or spawn markers.',
      zh: '開啟地圖，放置或替換物件，調整光照與出生標記。',
      ja: 'マップを開き、オブジェクトの配置や置き換え、照明や出現マーカーを調整します。',
    },
    slugs: [
      'open-stage-from-map-library',
      'extract-stage-from-map-library',
      'stage-object',
      'import-static-scene-mesh',
      'save-new-scene-object',
      'replace-existing-scene-model',
      'edit-scene-model-properties',
      'edit-stage-placement-row',
      'group-scene-placements-and-undo',
      'restore-scene-object-order',
      'edit-scene-spawn-marker',
      'preview-and-save-scene-lighting',
      'inspect-scene-skeleton',
      'export-scene-model-fbx',
      'batch-convert-scene-meshes',
    ],
  },
  {
    id: 'hud',
    label: { en: 'Menus, icons and HUD', zh: '選單、圖示與 HUD', ja: 'メニュー、アイコン、HUD' },
    description: {
      en: 'Edit display names, find and replace icons, and update battle HUD visuals.',
      zh: '編輯顯示名稱、尋找或替換圖示，以及更新戰鬥 HUD 的外觀。',
      ja: '表示名の編集、アイコンの検索や置き換え、バトル HUD の表示変更。',
    },
    slugs: [
      'look-up-card-icon-index',
      'replace-one-card-icon',
      'preview-gui-texture',
      'repoint-gui-collection',
      'look-up-stage-icon-pairs',
      'edit-stage-display-name',
      'edit-series-name-and-check-icon',
      'edit-character-list-name',
      'clone-character-gui-field',
      'associate-navi-costume-art',
      'replace-unit-hud-icon',
      'clone-and-recolor-battle-hud-skin',
      'repoint-hud-index-pack',
      'extend-one-gui-font-pack',
    ],
  },
  {
    id: 'audio',
    label: { en: 'Audio and voices', zh: '音訊與語音', ja: '音声とボイス' },
    description: {
      en: 'Follow audio links, change voice cues, and check BGM and sound banks.',
      zh: '追蹤音訊連結、更改語音提示，並檢查 BGM 和音效庫。',
      ja: '音声の参照、ボイスキューの変更、BGM やサウンドバンクの確認。',
    },
    slugs: [
      'edit-voice-order-cue-and-export',
      'edit-one-voice-file-path',
      'relink-existing-voice-slot-vot',
      'change-bgm-cue-and-check-hud',
      'edit-bgm-hud-title-and-music-id',
      'trace-saved-sound-links',
      'match-pilot-voice-cue-length',
      'repack-ac27-update-02-bgm-bank',
    ],
  },
  {
    id: 'missions',
    label: { en: 'Missions and Triad', zh: '任務與 Triad', ja: 'ミッションとトライアド' },
    description: {
      en: 'Preview mission phases, edit course entries, and verify local script changes.',
      zh: '預覽任務階段、編輯路線條目，並核對本機腳本變更。',
      ja: 'ミッション進行の確認、コース項目の編集、ローカルでのスクリプト変更の検証。',
    },
    slugs: [
      'preview-scene-mission',
      'edit-linear-mission-delay',
      'debug-linear-mission-phase-trace',
      'edit-ob-triad-course-name',
      'reorder-ob-triad-courses',
      'init-triad-pilot-name-list',
      'verify-ob-msc-roundtrip',
      'recompile-ob-msc-practice-copy',
    ],
  },
  {
    id: 'validation',
    label: { en: 'Validation and troubleshooting', zh: '驗證與疑難排解', ja: '検証とトラブルシューティング' },
    description: {
      en: 'Inspect package contents, verify a repack, and diagnose missing files or references.',
      zh: '檢查資產包內容、驗證重新打包結果，並找出缺少的檔案或參照。',
      ja: 'パックの内容や再パック結果を確認し、欠けているファイルや参照を調べます。',
    },
    slugs: [
      'verify-repacked-model',
      'match-fhm2d-structure',
      'inspect-workspace-pack-structure',
      'validate-stage-and-clear-scene-cache',
      'check-effect-motion-dependency',
      'check-ob-effect-folder-references',
    ],
  },
  {
    id: 'gvs',
    label: { en: 'Gundam Versus (PS4)', zh: 'Gundam Versus（PS4）', ja: 'Gundam Versus（PS4）' },
    description: {
      en: 'Use the GVS-specific workspace, archives, models and tables.',
      zh: '使用 GVS 專用工作區、封包、模型與表格。',
      ja: 'GVS 専用のワークスペース、アーカイブ、モデル、テーブルを使います。',
    },
    slugs: [
      'gvs-data-init-select',
      'gvs-archive-roundtrip',
      'gvs-add-remove-entry',
      'gvs-raw-path-id-file-name',
      'gvs-open-model-package',
      'gvs-validate-repack-model',
      'replace-gvs-unit-texture',
      'preview-gvs-motion-members',
      'write-gvs-motion-end-frame',
      'import-gvs-motion-fbx',
      'gvs-workspace-camera-table',
      'gvs-character-id-table-field',
      'gvs-unit-model-param-field',
      'gvs-workspace-param-unit-link',
      'gvs-stage-list-rename',
      'extract-gvs-stage-image-assets',
      'gvs-mission-msc-inspect',
      'gvs-triad-briefing-time-limit',
      'gvs-modding-probes',
    ],
  },
  {
    id: 'mbon',
    label: { en: 'Maxi Boost ON (PS4)', zh: 'Maxi Boost ON（PS4）', ja: 'Maxi Boost ON（PS4）' },
    description: {
      en: 'Use the MBON-specific workspace, inspect archives, and verify a repack.',
      zh: '使用 MBON 專用工作區，檢查封包並驗證重新打包結果。',
      ja: 'MBON 専用のワークスペースを使い、アーカイブと再パック結果を確認します。',
    },
    slugs: [
      'mbon-data-init-select',
      'mbon-archive-roundtrip',
      'mbon-inspect-entries',
      'mbon-add-remove-entry',
      'mbon-known-content-import',
      'mbon-verify-mark-clean-repack',
      'inspect-mbon-vbn-attachment-bones',
      'mbon-modding-probes',
    ],
  },
] as const satisfies readonly TutorialCategoryDefinition[];

const otherTutorials = {
  id: 'other',
  label: { en: 'Other tutorials', zh: '其他教學', ja: 'その他のチュートリアル' },
  description: { en: 'Workflows without a category yet.', zh: '尚未分類的操作流程。', ja: 'まだ分類されていない手順。' },
  slugs: [],
} as const satisfies TutorialCategoryDefinition;

export type TutorialCategory = (typeof tutorialCategories)[number];
export type TutorialCategoryId = TutorialCategory['id'];

const categoriesBySlug = new Map<string, TutorialCategory>();
for (const category of tutorialCategories) {
  for (const slug of category.slugs) categoriesBySlug.set(slug, category);
}

export function getTutorialCategory(slug: string): TutorialCategory | undefined {
  return categoriesBySlug.get(slug);
}

export function tutorialLocale(lang: string): Locale {
  return lang === 'zh' || lang === 'ja' ? lang : 'en';
}

export function getTutorialCategoryLabel(id: TutorialCategoryId, lang: string): string {
  return tutorialCategories.find((category) => category.id === id)?.label[tutorialLocale(lang)] ?? id;
}

export function getTutorialIndexHref(lang: string, category?: TutorialCategoryId): string {
  return `/${tutorialLocale(lang)}${docsRoute}/tutorials${category ? `#${category}` : ''}`;
}

/** Listed pages keep the order above. Pages with a `category:` in their frontmatter follow. */
export function groupTutorialItems<T>(entries: readonly { slug: string; category?: string; item: T }[]) {
  const bySlug = new Map(entries.map(({ slug, item }) => [slug, item]));
  const unlisted = entries.filter(({ slug }) => !getTutorialCategory(slug));
  const groups: { category: TutorialCategoryDefinition; items: T[] }[] = [];

  for (const category of tutorialCategories) {
    const listed = category.slugs.flatMap((slug) => {
      const item = bySlug.get(slug);
      return item === undefined ? [] : [item];
    });
    const tagged = unlisted.filter((entry) => entry.category === category.id).map(({ item }) => item);
    const items = [...listed, ...tagged];
    if (items.length > 0) groups.push({ category, items });
  }

  const other = unlisted.filter(({ category }) => !category).map(({ item }) => item);
  if (other.length > 0) groups.push({ category: otherTutorials, items: other });
  return groups;
}

export function groupTutorialPageTree(
  tree: PageTree.Root,
  lang: string,
  categoryOf: (slug: string) => string | undefined,
): PageTree.Root {
  const indexHref = getTutorialIndexHref(lang);
  const articlePrefix = `${indexHref}/`;
  const articleSlug = (url: string) => url.startsWith(articlePrefix) ? url.slice(articlePrefix.length).replace(/\/$/, '') : '';

  return {
    ...tree,
    children: tree.children.map((node) => {
      if (node.type !== 'folder' || node.index?.url.replace(/\/$/, '') !== indexHref) return node;

      const pages: { slug: string; category?: string; item: PageTree.Item }[] = [];
      const rest: PageTree.Node[] = [];
      for (const child of node.children) {
        const slug = child.type === 'page' ? articleSlug(child.url) : '';
        if (child.type === 'page' && slug && !slug.includes('/')) pages.push({ slug, category: categoryOf(slug), item: child });
        else rest.push(child);
      }

      const folders: PageTree.Folder[] = groupTutorialItems(pages).map(({ category, items }) => ({
        type: 'folder',
        $id: `${lang}:tutorials:${category.id}`,
        name: category.label[tutorialLocale(lang)],
        defaultOpen: false,
        children: items,
      }));

      return { ...node, defaultOpen: false, children: [...folders, ...rest] };
    }),
  };
}
