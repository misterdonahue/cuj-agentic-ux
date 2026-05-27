import { cujs, type CUJ } from '../data/cujs'
import {
  products,
  categoryOrder,
  type ProductCategory,
} from '../data/products'

export interface ProductTouchCount {
  productId: string
  count: number
}

export interface Transition {
  from: string
  to: string
  count: number
}

export interface CategoryCoverage {
  category: ProductCategory
  touched: number
  total: number
  percentage: number
}

export interface CUJStats {
  id: string
  title: string
  stepCount: number
  uniqueProducts: number
  categoriesTouched: ProductCategory[]
}

function countProductTouches(source: CUJ[] = cujs): ProductTouchCount[] {
  const counts = new Map<string, number>()
  for (const cuj of source) {
    for (const step of cuj.steps) {
      counts.set(step.productId, (counts.get(step.productId) ?? 0) + 1)
    }
  }
  return products
    .map((p) => ({ productId: p.id, count: counts.get(p.id) ?? 0 }))
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count)
}

export function getProductTouchCounts(source: CUJ[] = cujs): ProductTouchCount[] {
  return countProductTouches(source)
}

export function getTransitions(source: CUJ[] = cujs): Transition[] {
  const map = new Map<string, number>()
  for (const cuj of source) {
    const ordered = cuj.productsTouched
    for (let i = 0; i < ordered.length - 1; i++) {
      const key = `${ordered[i]}→${ordered[i + 1]}`
      map.set(key, (map.get(key) ?? 0) + 1)
    }
  }
  return [...map.entries()]
    .map(([key, count]) => {
      const [from, to] = key.split('→')
      return { from, to, count }
    })
    .sort((a, b) => b.count - a.count)
}

export function getCategoryCoverage(source: CUJ[] = cujs): CategoryCoverage[] {
  const touchedByCategory = new Map<ProductCategory, Set<string>>()
  const totals = new Map<ProductCategory, number>()

  for (const p of products) {
    totals.set(p.category, (totals.get(p.category) ?? 0) + 1)
  }

  for (const cuj of source) {
    for (const pid of cuj.productsTouched) {
      const product = products.find((p) => p.id === pid)
      if (!product) continue
      if (!touchedByCategory.has(product.category)) {
        touchedByCategory.set(product.category, new Set())
      }
      touchedByCategory.get(product.category)!.add(pid)
    }
  }

  return categoryOrder.map((category) => {
    const total = totals.get(category) ?? 0
    const touched = touchedByCategory.get(category)?.size ?? 0
    return {
      category,
      touched,
      total,
      percentage: total === 0 ? 0 : Math.round((touched / total) * 100),
    }
  })
}

export function getCUJStats(source: CUJ[] = cujs): CUJStats[] {
  return source.map((cuj) => {
    const categories = new Set<ProductCategory>()
    for (const pid of cuj.productsTouched) {
      const product = products.find((p) => p.id === pid)
      if (product) categories.add(product.category)
    }
    return {
      id: cuj.id,
      title: cuj.title,
      stepCount: cuj.steps.length,
      uniqueProducts: cuj.productsTouched.length,
      categoriesTouched: [...categories],
    }
  })
}

export function getMaxTouchCount(source: CUJ[] = cujs): number {
  const counts = getProductTouchCounts(source)
  return counts.length ? Math.max(...counts.map((c) => c.count)) : 1
}
