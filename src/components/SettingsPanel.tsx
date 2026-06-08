import type { AppSettings } from '../types';
import { THEMES } from '../types';

interface Props {
  settings: AppSettings;
  onChange: (settings: Partial<AppSettings>) => void;
}

export default function SettingsPanel({ settings, onChange }: Props) {
  return (
    <div class="settings-panel">
      <div class="settings-header">
        <span class="settings-title">设置</span>
      </div>

      <div class="settings-body">
        {/* Theme */}
        <div class="settings-section">
          <div class="settings-label">主题颜色</div>
          <div class="theme-grid">
            {THEMES.map((t) => (
              <button
                key={t.id}
                class={`theme-card ${settings.theme === t.id ? 'active' : ''}`}
                onClick={() => onChange({ theme: t.id })}
              >
                <div class={`theme-preview theme-preview-${t.id}`}></div>
                <span class="theme-name">{t.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Font size */}
        <div class="settings-section">
          <div class="settings-label">
            字体大小
            <span class="settings-value">{settings.fontSize}px</span>
          </div>
          <div class="font-size-control">
            <button
              class="font-btn"
              onClick={() => onChange({ fontSize: Math.max(10, settings.fontSize - 1) })}
            >
              −
            </button>
            <input
              type="range"
              min="10"
              max="20"
              step="1"
              value={settings.fontSize}
              onInput={(e) => onChange({ fontSize: parseInt(e.currentTarget.value) })}
              class="font-slider"
            />
            <button
              class="font-btn"
              onClick={() => onChange({ fontSize: Math.min(20, settings.fontSize + 1) })}
            >
              +
            </button>
          </div>
          <div class="font-preview" style={{ fontSize: settings.fontSize + 'px' }}>
            预览文字 AaBbCc 123
          </div>
        </div>
      </div>
    </div>
  );
}
