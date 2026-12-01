import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { X } from 'lucide-react';

interface ImageCropperProps {
  imageSrc: string;
  onCropComplete: (croppedBase64: string) => void;
  onClose: () => void;
}

export const ImageCropper: React.FC<ImageCropperProps> = ({ imageSrc, onCropComplete, onClose }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const handleCropComplete = useCallback((_croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const createCroppedImage = async () => {
    try {
      const image = new Image();
      image.src = imageSrc;
      await new Promise(resolve => (image.onload = resolve));

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const size = Math.max(croppedAreaPixels.width, croppedAreaPixels.height);
      canvas.width = size;
      canvas.height = size;

      // Draw image cropped
      ctx.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        size,
        size
      );

      // Create a circular crop
      const circleCanvas = document.createElement('canvas');
      circleCanvas.width = size;
      circleCanvas.height = size;
      const circleCtx = circleCanvas.getContext('2d');
      if (!circleCtx) return;

      circleCtx.beginPath();
      circleCtx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2, true);
      circleCtx.closePath();
      circleCtx.clip();
      circleCtx.drawImage(canvas, 0, 0);

      const base64Image = circleCanvas.toDataURL('image/jpeg');
      onCropComplete(base64Image);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden flex flex-col shadow-2xl">
        <div className="flex justify-between items-center p-4 border-b border-slate-700">
          <h3 className="text-lg font-bold text-white">Crop Photo</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <X size={20} />
          </button>
        </div>
        <div className="relative h-80 w-full bg-slate-900">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onCropComplete={handleCropComplete}
            onZoomChange={setZoom}
          />
        </div>
        <div className="p-4 border-t border-slate-700 flex flex-col gap-4">
          <input
            type="range"
            value={zoom}
            min={1}
            max={3}
            step={0.1}
            aria-labelledby="Zoom"
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
          <div className="flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 rounded font-medium text-slate-300 hover:bg-slate-700 transition">
              Cancel
            </button>
            <button onClick={createCroppedImage} className="px-6 py-2 rounded font-bold text-slate-900 bg-emerald-500 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20">
              Save Photo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
