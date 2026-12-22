'use client';

import { useEffect } from 'react';

const MATERIAL_SYMBOL_NAMES = [
  '3d_rotation',
  'account_balance',
  'account_balance_wallet',
  'ads_click',
  'analytics',
  'animation',
  'apparel',
  'architecture',
  'arrow_back',
  'arrow_forward',
  'auto_awesome',
  'auto_fix_high',
  'auto_fix_normal',
  'blur_linear',
  'blur_on',
  'brush',
  'business',
  'calendar_today',
  'call',
  'campaign',
  'chair',
  'check_circle',
  'checkroom',
  'chevron_left',
  'chevron_right',
  'close',
  'content_cut',
  'design_services',
  'devices',
  'directions',
  'director_chair',
  'diversity_3',
  'draw',
  'emoji_events',
  'equalizer',
  'error',
  'expand_more',
  'face_retouching_natural',
  'filter_list',
  'filter_vintage',
  'flare',
  'folder_managed',
  'format_quote',
  'forum',
  'grain',
  'groups',
  'history_edu',
  'hub',
  'image',
  'image_not_supported',
  'javascript',
  'joystick',
  'language',
  'location_on',
  'mail',
  'menu_book',
  'mic',
  'motion_photos_on',
  'movie',
  'movie_edit',
  'movie_filter',
  'navigation',
  'open_in_new',
  'palette',
  'payments',
  'person',
  'person_add',
  'person_celebrate',
  'phone_iphone',
  'photo_camera',
  'photo_library',
  'polyline',
  'psychology',
  'public',
  'rebase_edit',
  'rocket_launch',
  'schedule',
  'schema',
  'school',
  'search',
  'search_check',
  'search_off',
  'settings_suggest',
  'smart_toy',
  'speaker',
  'speed',
  'sports_esports',
  'star',
  'stars',
  'surround_sound',
  'terminal',
  'theater_comedy',
  'timer',
  'touch_app',
  'trending_flat',
  'trending_up',
  'trophy',
  'verified',
  'video_camera_back',
  'video_camera_front',
  'video_library',
  'video_settings',
  'videogame_asset',
  'view_in_ar',
  'view_in_ar_new',
  'vrpavilion',
  'water_drop',
  'web',
  'weekend',
  'work_history',
] as const;

export const MATERIAL_SYMBOLS_HREF =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0' +
  `&icon_names=${MATERIAL_SYMBOL_NAMES.join(',')}` +
  '&display=swap';

function injectMaterialSymbols() {
  if (document.querySelector('link[data-material-symbols="true"]')) return;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = MATERIAL_SYMBOLS_HREF;
  link.dataset.materialSymbols = 'true';
  link.onload = () => {
    document.documentElement.classList.add('material-symbols-ready');
  };
  document.head.appendChild(link);
}

export function MaterialSymbolsFont() {
  useEffect(() => {
    const idleCallback = window.requestIdleCallback;
    if (typeof idleCallback === 'function') {
      const idleId = idleCallback(injectMaterialSymbols, { timeout: 1800 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timer = window.setTimeout(injectMaterialSymbols, 1);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    </>
  );
}
