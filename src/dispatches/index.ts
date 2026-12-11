import type { ComponentType } from 'react';
import OrcaDossier from './OrcaDossier';
import PosidoniaDossier from './PosidoniaDossier';
import LionfishDossier from './LionfishDossier';
import CephalopodDossier from './CephalopodDossier';
import IndoPacificDossier from './IndoPacificDossier';
import PenguinDossier from './PenguinDossier';
import LessepsianMigrationMap from './LessepsianMigrationMap';
import BerkeleyOct2026Telemetry from './BerkeleyOct2026Telemetry';
import AfricaSinkingCities from './AfricaSinkingCities';
import ThreeDOceanTracking from './ThreeDOceanTracking';
import EarthUnderFire from './EarthUnderFire';
import UnescoOceanReport from './UnescoOceanReport'; // <-- YENİ EKLENDİ
import DeepSeaNodules from './DeepSeaNodules';
import KelpFarming from './KelpFarming';

// 1. JSON dosyalarını otomatik olarak içe aktar
const modules = import.meta.glob<{ default: any }>('../content/dispatches/*.json', { eager: true });

// 2. JSON'ları okuyup bir diziye dönüştür ve tarihe göre yeniden eskiye sırala
export const DISPATCHES = Object.values(modules)
  .map((mod) => mod.default)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

// 3. BİLEŞEN KAYIT DEFTERİ
export const DISPATCH_COMPONENTS: Record<string, ComponentType<{ article: any }>> = {
  'dossier-001': OrcaDossier,
  'dossier-002': PosidoniaDossier,
  'dossier-003': LionfishDossier,
  'dossier-004': CephalopodDossier,
  'dossier-005': IndoPacificDossier,
  'dossier-006': PenguinDossier,
  'dossier-007': LessepsianMigrationMap,
  'dossier-008': BerkeleyOct2026Telemetry,
  'dossier-009': AfricaSinkingCities,
  'dossier-010': ThreeDOceanTracking,
  'dossier-011': EarthUnderFire,
  'dossier-012': UnescoOceanReport,
  'dossier-013': DeepSeaNodules,
  'dossier-014': KelpFarming,
};