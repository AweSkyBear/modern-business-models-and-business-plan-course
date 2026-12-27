import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import SequencePlayer from './components/SequencePlayer.vue'
import Quiz from './components/Quiz.vue'
import VideoEmbed from './components/VideoEmbed.vue'
import LessonMeta from './components/LessonMeta.vue'
import LessonFooter from './components/LessonFooter.vue'
import CourseProgress from './components/CourseProgress.vue'
import CanvasLab from './components/labs/CanvasLab.vue'
import SubscriptionLab from './components/labs/SubscriptionLab.vue'
import AudienceLab from './components/labs/AudienceLab.vue'
import CreativeMixLab from './components/labs/CreativeMixLab.vue'
import CapacityLab from './components/labs/CapacityLab.vue'
import MarketLab from './components/labs/MarketLab.vue'
import PricingLab from './components/labs/PricingLab.vue'
import CashLab from './components/labs/CashLab.vue'
import FunnelLab from './components/labs/FunnelLab.vue'
import RiskLab from './components/labs/RiskLab.vue'
import PlanReviewLab from './components/labs/PlanReviewLab.vue'
import PlanBuilder from './components/labs/PlanBuilder.vue'
import './custom.css'

const components = {
  SequencePlayer, Quiz, VideoEmbed, CourseProgress,
  CanvasLab, SubscriptionLab, AudienceLab, CreativeMixLab, CapacityLab, MarketLab,
  PricingLab, CashLab, FunnelLab, RiskLab, PlanReviewLab, PlanBuilder,
}

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(LessonMeta),
      'doc-after': () => h(LessonFooter),
    })
  },
  enhanceApp({ app }) {
    for (const [name, c] of Object.entries(components)) app.component(name, c)
  },
} satisfies Theme
