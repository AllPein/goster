<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const billingPeriod = ref<'monthly' | 'yearly'>('monthly')

const plans = [
  {
    id: 'free',
    name: 'Бесплатный',
    description: 'Для знакомства с сервисом',
    price: { monthly: 0, yearly: 0 },
    features: [
      '3 документа',
      'Базовое форматирование',
      'Экспорт в DOCX',
    ],
    limitations: [
      'Без приоритетной поддержки',
    ],
    cta: 'Текущий план',
    popular: false,
  },
  {
    id: 'basic',
    name: 'Базовый',
    description: 'Для студентов',
    price: { monthly: 299, yearly: 2390 },
    features: [
      '10 документов в месяц',
      'Полное форматирование',
      'Экспорт в DOCX и PDF',
      'Email поддержка',
    ],
    limitations: [],
    cta: 'Выбрать план',
    popular: true,
  },
  {
    id: 'pro',
    name: 'Про',
    description: 'Для активных пользователей',
    price: { monthly: 599, yearly: 4790 },
    features: [
      'Безлимитные документы',
      'Полное форматирование',
      'Все форматы экспорта',
      'Приоритетная поддержка',
      'API доступ',
      'Шаблоны ВКР',
    ],
    limitations: [],
    cta: 'Выбрать план',
    popular: false,
  },
]

function getPrice(plan: typeof plans[0]) {
  return plan.price[billingPeriod.value]
}

function formatPrice(price: number) {
  return price.toLocaleString('ru-RU')
}
</script>

<template>
  <div class="pricing-view">
    <div class="pricing-header">
      <h1>Выберите подходящий план</h1>
      <p>Начните бесплатно, обновитесь когда понадобится</p>
      
      <div class="billing-toggle">
        <button
          :class="{ active: billingPeriod === 'monthly' }"
          @click="billingPeriod = 'monthly'"
        >
          Ежемесячно
        </button>
        <button
          :class="{ active: billingPeriod === 'yearly' }"
          @click="billingPeriod = 'yearly'"
        >
          Ежегодно
          <span class="discount-badge">-20%</span>
        </button>
      </div>
    </div>

    <div class="pricing-grid">
      <div
        v-for="plan in plans"
        :key="plan.id"
        class="pricing-card"
        :class="{ popular: plan.popular }"
      >
        <div v-if="plan.popular" class="popular-badge">Популярный</div>
        
        <div class="plan-header">
          <h2>{{ plan.name }}</h2>
          <p>{{ plan.description }}</p>
        </div>

        <div class="plan-price">
          <span class="price-amount">{{ formatPrice(getPrice(plan)) }}</span>
          <span class="price-currency">₽</span>
          <span class="price-period" v-if="getPrice(plan) > 0">
            / {{ billingPeriod === 'monthly' ? 'мес' : 'год' }}
          </span>
        </div>

        <ul class="plan-features">
          <li v-for="feature in plan.features" :key="feature" class="feature">
            <span class="feature-check">✓</span>
            {{ feature }}
          </li>
          <li v-for="limitation in plan.limitations" :key="limitation" class="limitation">
            <span class="feature-x">✗</span>
            {{ limitation }}
          </li>
        </ul>

        <div class="plan-action">
          <RouterLink
            v-if="!authStore.isAuthenticated"
            :to="plan.id === 'free' ? '/register' : `/register?plan=${plan.id}`"
            class="btn"
            :class="plan.popular ? 'btn-primary' : 'btn-secondary'"
          >
            {{ plan.cta }}
          </RouterLink>
          <button
            v-else
            class="btn"
            :class="plan.popular ? 'btn-primary' : 'btn-secondary'"
          >
            {{ plan.cta }}
          </button>
        </div>
      </div>
    </div>

    <div class="pricing-faq">
      <h2>Часто задаваемые вопросы</h2>
      
      <div class="faq-grid">
        <div class="faq-item">
          <h3>Что входит в бесплатный план?</h3>
          <p>Вы получаете 3 документа для форматирования. Этого достаточно, чтобы оценить качество сервиса.</p>
        </div>
        <div class="faq-item">
          <h3>Могу ли я отменить подписку?</h3>
          <p>Да, вы можете отменить подписку в любой момент. Доступ сохранится до конца оплаченного периода.</p>
        </div>
        <div class="faq-item">
          <h3>Какие форматы поддерживаются?</h3>
          <p>Мы принимаем DOCX и PDF файлы. Экспорт доступен в DOCX и PDF.</p>
        </div>
        <div class="faq-item">
          <h3>Есть ли скидки для студентов?</h3>
          <p>Да! Напишите нам с университетского email для получения скидки 50%.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pricing-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.pricing-header {
  text-align: center;
  margin-bottom: 3rem;
}

.pricing-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.pricing-header p {
  color: var(--color-text-secondary);
  font-size: 1.25rem;
  margin-bottom: 2rem;
}

.billing-toggle {
  display: inline-flex;
  background: var(--color-bg-secondary);
  border-radius: 0.5rem;
  padding: 0.25rem;
}

.billing-toggle button {
  padding: 0.75rem 1.5rem;
  border: none;
  background: none;
  border-radius: 0.375rem;
  font-weight: 500;
  cursor: pointer;
  color: var(--color-text-secondary);
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.billing-toggle button.active {
  background: var(--color-bg);
  color: var(--color-text);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.discount-badge {
  background: var(--color-success);
  color: white;
  padding: 0.125rem 0.5rem;
  border-radius: 1rem;
  font-size: 0.75rem;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 4rem;
}

.pricing-card {
  position: relative;
  padding: 2rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
}

.pricing-card.popular {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 1px var(--color-primary);
}

.popular-badge {
  position: absolute;
  top: -0.75rem;
  left: 50%;
  transform: translateX(-50%);
  background: var(--color-primary);
  color: white;
  padding: 0.25rem 1rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.plan-header {
  margin-bottom: 1.5rem;
}

.plan-header h2 {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.plan-header p {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

.plan-price {
  margin-bottom: 1.5rem;
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.price-amount {
  font-size: 3rem;
  font-weight: 700;
}

.price-currency {
  font-size: 1.5rem;
  font-weight: 600;
}

.price-period {
  color: var(--color-text-muted);
}

.plan-features {
  list-style: none;
  flex: 1;
  margin-bottom: 1.5rem;
}

.plan-features li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.5rem 0;
  font-size: 0.9rem;
}

.feature-check {
  color: var(--color-success);
  font-weight: 700;
}

.feature-x {
  color: var(--color-text-muted);
}

.limitation {
  color: var(--color-text-muted);
}

.plan-action .btn {
  width: 100%;
  text-align: center;
  text-decoration: none;
  display: block;
}

/* FAQ */
.pricing-faq {
  padding-top: 4rem;
  border-top: 1px solid var(--color-border);
}

.pricing-faq h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 2rem;
}

.faq-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.faq-item h3 {
  font-size: 1rem;
  margin-bottom: 0.5rem;
}

.faq-item p {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .pricing-grid {
    grid-template-columns: 1fr;
    max-width: 400px;
    margin-left: auto;
    margin-right: auto;
  }
}

@media (max-width: 768px) {
  .faq-grid {
    grid-template-columns: 1fr;
  }
}
</style>
