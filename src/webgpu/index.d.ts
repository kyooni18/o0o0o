import type { MotionValue } from '../../index.js';
export type WebGPUValueBinding = MotionValue | { value: MotionValue; index?: number };
export class WebGPUBufferBinder {
  constructor(device: { queue: { writeBuffer(...args: any[]): void } }, buffer: unknown, bindings: WebGPUValueBinding[], options?: {
    byteOffset?: number;
    floatCount?: number;
    requestFrame?: (callback: FrameRequestCallback) => any;
    cancelFrame?: (id: any) => void;
    flushInitial?: boolean;
  });
  readonly data: Float32Array;
  readonly writes: number;
  flush(): boolean;
  flushNow(): this;
  dispose(): void;
}
export function createWebGPUBufferBinder(device: ConstructorParameters<typeof WebGPUBufferBinder>[0], buffer: unknown, bindings: WebGPUValueBinding[], options?: ConstructorParameters<typeof WebGPUBufferBinder>[3]): WebGPUBufferBinder;
