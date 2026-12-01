import type { ProjectItem } from '../types/portfolio';

export function ProjectSchematic({ type }: { type: ProjectItem['schematicType'] }) {
  if (type === 'amanah') {
    return (
      <svg viewBox="0 0 400 180" className="w-full h-full" fill="none" aria-hidden="true">
        <rect width="400" height="180" fill="currentColor" fillOpacity="0.02" />
        <path d="M40 90 H145 M255 90 H360 M200 32 V55 M200 125 V150" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
        <rect x="145" y="55" width="110" height="70" rx="8" stroke="#22D3EE" strokeWidth="1.5" fill="#22D3EE" fillOpacity="0.06" />
        <text x="200" y="86" textAnchor="middle" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">ESP32 CORE</text>
        <text x="200" y="103" textAnchor="middle" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="9">RFID · TCS3200</text>
        <rect x="24" y="72" width="66" height="36" rx="6" stroke="currentColor" strokeOpacity="0.25" />
        <text x="57" y="93" textAnchor="middle" fill="currentColor" fillOpacity="0.7" fontFamily="JetBrains Mono, monospace" fontSize="9">SENSORS</text>
        <rect x="310" y="72" width="66" height="36" rx="6" stroke="#10B981" strokeOpacity="0.6" />
        <text x="343" y="93" textAnchor="middle" fill="#10B981" fontFamily="JetBrains Mono, monospace" fontSize="9">WEB SIM</text>
        <text x="200" y="25" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontFamily="JetBrains Mono, monospace" fontSize="8">LCD I2C · LED · BUZZER</text>
        <text x="200" y="164" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontFamily="JetBrains Mono, monospace" fontSize="8">SERVO ACTUATOR · PHOTO PLACEHOLDER</text>
      </svg>
    );
  }
  if (type === 'wastewise') {
    return (
      <svg viewBox="0 0 400 180" className="w-full h-full" fill="none" aria-hidden="true">
        <rect x="52" y="42" width="84" height="96" rx="8" stroke="#22D3EE" strokeOpacity="0.5" fill="#22D3EE" fillOpacity="0.04" />
        <text x="94" y="86" textAnchor="middle" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="10">SORTING</text>
        <text x="94" y="101" textAnchor="middle" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="8">SMART BIN</text>
        <path d="M136 90 H264" stroke="#10B981" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="5 5" />
        <polygon points="260,85 270,90 260,95" fill="#10B981" fillOpacity="0.7" />
        <rect x="272" y="54" width="84" height="72" rx="8" stroke="#10B981" strokeOpacity="0.55" fill="#10B981" fillOpacity="0.05" />
        <text x="314" y="88" textAnchor="middle" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="10">REWARD</text>
        <text x="314" y="103" textAnchor="middle" fill="#10B981" fontFamily="JetBrains Mono, monospace" fontSize="8">MECHANISM</text>
        <text x="200" y="160" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontFamily="JetBrains Mono, monospace" fontSize="8">BINOVATORS CONCEPT · IMAGE PLACEHOLDER</text>
      </svg>
    );
  }
  if (type === 'robot') {
    return (
      <svg viewBox="0 0 400 180" className="w-full h-full" fill="none" aria-hidden="true">
        <rect x="132" y="34" width="136" height="92" rx="14" stroke="#22D3EE" strokeWidth="1.5" fill="#22D3EE" fillOpacity="0.05" />
        <rect x="150" y="52" width="100" height="32" rx="4" stroke="#10B981" strokeOpacity="0.7" fill="#10B981" fillOpacity="0.08" />
        <text x="200" y="72" textAnchor="middle" fill="#10B981" fontFamily="JetBrains Mono, monospace" fontSize="9">LCD 1602 I2C</text>
        <circle cx="168" cy="104" r="6" stroke="#22D3EE" strokeOpacity="0.7" />
        <circle cx="232" cy="104" r="6" stroke="#22D3EE" strokeOpacity="0.7" />
        <path d="M188 104 H212" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
        <text x="200" y="154" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontFamily="JetBrains Mono, monospace" fontSize="8">ARDUINO NANO · DS3231 RTC · BUZZER</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 180" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="200" cy="84" r="46" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 5" />
      <circle cx="200" cy="84" r="24" stroke="#22D3EE" strokeOpacity="0.5" strokeWidth="1.2" />
      <text x="200" y="81" textAnchor="middle" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">ORGANIC</text>
      <text x="200" y="94" textAnchor="middle" fill="#10B981" fontFamily="JetBrains Mono, monospace" fontSize="8">COMPOST</text>
      <text x="200" y="156" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontFamily="JetBrains Mono, monospace" fontSize="8">FST COMMUNITY INITIATIVE · ONGOING</text>
    </svg>
  );
}
