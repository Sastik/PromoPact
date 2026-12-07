import RwBlogList from '../framer-port/RwBlogList'

const full = { width: '100%' } as const

export function BlogPage() {
  return (
    <main>
      <RwBlogList {...({ style: full } as any)} />
    </main>
  )
}
