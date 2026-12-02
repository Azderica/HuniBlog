import TOCInline from 'pliny/ui/TOCInline'
import Pre from 'pliny/ui/Pre'
import BlogNewsletterForm from 'pliny/ui/BlogNewsletterForm'
import type { MDXComponents } from 'mdx/types'
import Image from './Image'
import CustomLink from './Link'
import TableWrapper from './TableWrapper'

const basePath = process.env.BASE_PATH || ''

// eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
const Img = ({ src, ...rest }: React.ImgHTMLAttributes<HTMLImageElement>) => (
  <img src={src?.startsWith('/') ? `${basePath}${src}` : src} {...rest} />
)

export const components: MDXComponents = {
  Image,
  TOCInline,
  a: CustomLink,
  img: Img,
  pre: Pre,
  table: TableWrapper,
  BlogNewsletterForm,
}
