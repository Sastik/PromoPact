/** Minimal Framer runtime shim so Reachwise code components run in Vite. */

export const ControlType = {
  Boolean: 'boolean',
  Number: 'number',
  String: 'string',
  Enum: 'enum',
  Color: 'color',
  Font: 'font',
  Image: 'image',
  File: 'file',
  Link: 'link',
  ComponentInstance: 'componentinstance',
  Array: 'array',
  Object: 'object',
  ResponsiveImage: 'responsiveimage',
  EventHandler: 'eventhandler',
  Transition: 'transition',
} as const

type Target = 'CANVAS' | 'EXPORT' | 'PREVIEW' | 'THUMBNAIL'

export const RenderTarget = {
  canvas: 'CANVAS' as Target,
  export: 'EXPORT' as Target,
  preview: 'PREVIEW' as Target,
  thumbnail: 'THUMBNAIL' as Target,
  current(): Target {
    return 'PREVIEW'
  },
}

export function addPropertyControls(_component: unknown, _controls?: unknown) {
  // no-op outside Framer
}

export function useIsStaticRenderer() {
  return false
}
