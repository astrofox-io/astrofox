import { FFT_SIZE, SAMPLE_RATE } from '@/app/constants';
import FFTParser from '@/lib/audio/FFTParser';
import CanvasBars from '@/lib/canvas/CanvasBars';
import Display from '@/lib/core/Display';
import { layer2D, registerDisplayLayer } from '@/lib/core/render/displayLayerRegistry';
import { BarSpectrumDisplayLayer } from '@/lib/core/render/layers/BarSpectrumDisplayLayer';
import { property, stageHeight, stageWidth } from '@/lib/utils/controls';

export default class BarSpectrumDisplay extends Display {
  declare bars: CanvasBars;
  declare parser: FFTParser;

  static config = {
    name: 'BarSpectrumDisplay',
    description: 'Displays an audio bar spectrum.',
    type: 'display',
    label: 'Bar Spectrum',
    order: 5,
    transform: { heightIncludesShadow: true },
    defaultProperties: {
      width: 770,
      height: 240,
      x: 0,
      y: 0,
      barWidth: -1,
      barSpacing: -1,
      barWidthAutoSize: 1,
      barSpacingAutoSize: 1,
      cornerRadius: 0,
      shadowHeight: 100,
      color: ['#FFFFFF', '#FFFFFF'],
      shadowColor: ['#333333', '#000000'],
      rotation: 0,
      zoom: 1,
      opacity: 1.0,
      fftSize: FFT_SIZE,
      sampleRate: SAMPLE_RATE,
      smoothingTimeConstant: 0.5,
      minDecibels: -100,
      maxDecibels: -12,
      minFrequency: 0,
      maxFrequency: 6000,
      normalize: true,
    },
    controls: {
      maxDecibels: {
        label: 'Max dB',
        type: 'number',
        min: -40,
        max: 0,
        step: 1,
        withRange: true,
      },
      minFrequency: {
        label: 'Min Frequency',
        type: 'number',
        min: 0,
        max: property('maxFrequency'),
        step: 10,
        withRange: true,
      },
      maxFrequency: {
        label: 'Max Frequency',
        type: 'number',
        min: property('minFrequency'),
        max: 22000,
        step: 10,
        withRange: true,
      },
      smoothingTimeConstant: {
        label: 'Smoothing',
        type: 'number',
        min: 0,
        max: 0.99,
        step: 0.01,
        withRange: true,
      },
      width: {
        label: 'Width',
        type: 'number',
        min: 0,
        max: stageWidth(),
        withRange: true,
      },
      height: {
        label: 'Height',
        type: 'number',
        min: 0,
        max: stageHeight(),
        withRange: true,
      },
      shadowHeight: {
        label: 'Shadow Height',
        type: 'number',
        min: 0,
        max: stageWidth(),
        withRange: true,
      },
      barWidthAutoSize: {
        label: 'Bar Width',
        type: 'toggle',
        inputProps: {
          label: 'Auto-size',
        },
      },
      barWidth: {
        type: 'number',
        min: property('barWidthAutoSize', (n: unknown) => (n ? -1 : 1)),
        max: stageWidth(),
        hidden: property('barWidthAutoSize'),
        withRange: true,
      },
      barSpacingAutoSize: {
        label: 'Bar Spacing',
        type: 'toggle',
        inputProps: {
          label: 'Auto-size',
        },
      },
      barSpacing: {
        type: 'number',
        min: property('barSpacingAutoSize', (n: unknown) => (n ? -1 : 1)),
        max: stageWidth(),
        hidden: property('barSpacingAutoSize'),
        withRange: true,
      },
      color: {
        label: 'Bar Color',
        type: 'colorrange',
      },
      shadowColor: {
        label: 'Shadow Color',
        type: 'colorrange',
      },
      cornerRadius: {
        group: 'Appearance',
        label: 'Corner Radius',
        type: 'number',
        min: 0,
        max: 50,
        step: 1,
        withRange: true,
      },
      rotation: {
        group: 'Appearance',
        label: 'Rotation',
        type: 'number',
        min: 0,
        max: 360,
        // Keyframes may hold any number of turns.
        unbounded: true,
        withRange: true,
        withReactor: true,
      },
      zoom: {
        group: 'Appearance',
        label: 'Scale',
        type: 'number',
        min: 1,
        max: 10,
        step: 0.01,
        withRange: true,
        withReactor: true,
      },
      opacity: {
        group: 'Appearance',
        label: 'Opacity',
        type: 'number',
        min: 0,
        max: 1.0,
        step: 0.01,
        withRange: true,
        withReactor: true,
      },
      x: {
        group: 'Position',
        label: 'X',
        type: 'number',
        min: stageWidth((n: number) => -n),
        max: stageWidth(),
        withRange: true,
        hideFill: true,
      },
      y: {
        group: 'Position',
        label: 'Y',
        type: 'number',
        min: stageWidth((n: number) => -n),
        max: stageWidth(),
        withRange: true,
        hideFill: true,
      },
    },
  };

  constructor(properties?: Record<string, unknown>) {
    super(BarSpectrumDisplay, properties);

    const canvas = new OffscreenCanvas(1, 1);
    const props = this.properties as Record<string, unknown>;
    this.bars = new CanvasBars(props, canvas);
    this.parser = new FFTParser({
      ...props,
      fftSize: FFT_SIZE,
      sampleRate: SAMPLE_RATE,
    });
  }

  update(properties: Record<string, unknown>) {
    const { barWidthAutoSize, barSpacingAutoSize } = properties;

    if (barWidthAutoSize !== undefined) {
      properties.barWidth = barWidthAutoSize ? -1 : 1;
    }
    if (barSpacingAutoSize !== undefined) {
      properties.barSpacing = barSpacingAutoSize ? -1 : 1;
    }

    const changed = super.update(properties);

    if (changed) {
      this.bars.update(properties);
      this.parser.update(properties);
    }

    return changed;
  }
}

registerDisplayLayer(BarSpectrumDisplay.config.name, layer2D(BarSpectrumDisplayLayer));
