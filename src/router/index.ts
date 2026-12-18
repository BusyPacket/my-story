import { createRouter, createWebHistory } from 'vue-router'

import StoryDetailView from '@/views/StoryDetailView.vue'
import TimelineView from '@/views/TimelineView.vue'
import AssetView from '@/views/AssetView.vue'

// 记录离开页面时的滚动位置，返回时恢复到原位置
const scrollPositions = new Map<string, number>()

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    const savedTop = scrollPositions.get(to.fullPath)
    return savedTop !== undefined ? { top: savedTop } : { top: 0 }
  },
  routes: [
    {
      path: '/',
      redirect: '/timeline',
    },
    {
      path: '/timeline',
      name: 'timeline',
      component: TimelineView,
    },
    {
      path: '/story/:id',
      name: 'story-detail',
      component: StoryDetailView,
    },
    {
      path: '/asset',
      name: 'asset',
      component: AssetView,
    },
  ],
})

router.beforeEach((_to, from) => {
  if (from.name) scrollPositions.set(from.fullPath, window.scrollY)
})

export default router
