import { useState } from 'react';
import {
  Camera,
  Headphones,
  Keyboard,
  Mic,
  Monitor,
  Mouse,
  PenTool,
  Printer,
  Projector,
  Speaker,
} from 'lucide-react';
import { DeviceCategory } from '../data/devices';

interface DeviceImageProps {
  src: string;
  alt: string;
  deviceId: string;
  deviceName: string;
  category: DeviceCategory;
  className?: string;
}

function getFallbackIcon(deviceId: string) {
  if (deviceId.includes('keyboard')) return Keyboard;
  if (deviceId.includes('mouse')) return Mouse;
  if (deviceId.includes('mic') || deviceId.includes('mv7')) return Mic;
  if (deviceId.includes('webcam') || deviceId.includes('brio')) return Camera;
  if (deviceId.includes('wacom') || deviceId.includes('tablet')) return PenTool;
  if (deviceId.includes('monitor') || deviceId.includes('ultrasharp')) return Monitor;
  if (deviceId.includes('headphone') || deviceId.includes('1000xm5')) return Headphones;
  if (deviceId.includes('speaker') || deviceId.includes('audioengine')) return Speaker;
  if (deviceId.includes('projector') || deviceId.includes('gv31')) return Projector;
  return Printer;
}

export function DeviceImage({
  src,
  alt,
  deviceId,
  deviceName,
  category,
  className = '',
}: DeviceImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const FallbackIcon = getFallbackIcon(deviceId);
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <FallbackIcon className="w-12 h-12 text-slate-500 mb-3" strokeWidth={1.5} />
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {category === 'input' ? 'Input Device' : 'Output Device'}
        </span>
        <span className="text-sm font-semibold text-slate-800 mt-1 max-w-[20ch]">
          {deviceName}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
