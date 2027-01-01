<template>
  <div class="gd-root" :class="{ 'gd-dark': dark }">
    <!-- Navigation -->
    <header class="gd-nav">
      <div class="gd-container gd-nav-inner">
        <a class="gd-brand" href="#top">
          <span class="gd-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <span>gridline<span style="color: var(--gd-blue)">.</span></span>
        </a>

        <nav class="gd-nav-links" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#foundation">Foundation</a>
          <a href="#palette">Palette</a>
          <a href="#contact">Contact</a>
        </nav>

        <div class="gd-nav-actions">
          <button
            class="gd-theme-toggle"
            type="button"
            :aria-label="dark ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="dark = !dark"
          >
            <Sun v-if="dark" class="w-4 h-4" />
            <Moon v-else class="w-4 h-4" />
          </button>
          <a href="#contact" class="gd-btn">Get Started</a>
        </div>
      </div>
    </header>

    <main id="top">
      <!-- Hero -->
      <section class="gd-container gd-hero">
        <div>
          <p class="gd-eyebrow">Design system / Edition 01</p>
          <h1 class="gd-h2">
            Build with <span class="gd-gradient">clarity</span>.<br />
            Move with speed.
          </h1>
          <p class="gd-lead">
            A four-pixel rhythm, confident color, and nothing that doesn't earn its
            place. Gridline is a working system for products that want to feel
            direct, vibrant, and unmistakably modern.
          </p>

          <div class="gd-actions">
            <a href="#contact" class="gd-btn">Get Started <ArrowUpRight class="w-4 h-4" /></a>
            <a href="#work" class="gd-btn gd-btn--ghost">View the work</a>
          </div>

          <div class="gd-meta">
            <span>Oswald / Roboto</span>
            <span>4px grid</span>
            <span>Flat surfaces</span>
            <span>0.2s motion</span>
          </div>
        </div>

        <figure class="gd-hero-visual">
          <img :src="work[0].image" :alt="work[0].title" />
          <figcaption class="gd-hero-visual-bar">
            <span><strong>{{ work[0].title }}</strong> — featured</span>
            <span>01 / {{ work.length }}</span>
          </figcaption>
        </figure>
      </section>

      <!-- Big number + gallery -->
      <section id="work" class="gd-container gd-section">
        <div class="gd-bignum">
          <div class="gd-display">06</div>
          <div>
            <p class="gd-eyebrow">01 — Work</p>
            <h2 class="gd-h3">Selected projects</h2>
            <p class="gd-lead">
              Real screens, clean compositions, and a consistent visual rhythm.
              Every image sits in a 12px card with no decorative noise.
            </p>
          </div>
        </div>

        <div class="gd-gallery">
          <article v-for="item in work" :key="item.title" class="gd-image-card">
            <div class="gd-image-frame">
              <img :src="item.image" :alt="item.title" loading="lazy" />
            </div>
            <div class="gd-image-body">
              <span class="gd-tag">{{ item.category }}</span>
              <h3 class="gd-h4">{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </article>
        </div>
      </section>

      <!-- Foundation -->
      <section id="foundation" class="gd-container gd-section">
        <p class="gd-eyebrow">02 — Foundation</p>
        <h2 class="gd-h3">A system built to be used, not admired.</h2>
        <div class="gd-cards" style="margin-top: var(--gd-s6)">
          <article v-for="item in principles" :key="item.title" class="gd-card">
            <div class="gd-card-bar"></div>
            <h3 class="gd-h4">{{ item.title }}</h3>
            <p>{{ item.text }}</p>
            <a href="#contact" class="gd-card-link">
              Read the detail <ArrowUpRight class="inline-block w-3 h-3 align-[-1px]" />
            </a>
          </article>
        </div>
      </section>

      <!-- Palette -->
      <section id="palette" class="gd-container gd-section">
        <p class="gd-eyebrow">03 — Palette</p>
        <h2 class="gd-h3">Six colors. Zero ambiguity.</h2>
        <div class="gd-swatches" style="margin-top: var(--gd-s6)">
          <div v-for="color in swatches" :key="color.name" class="gd-swatch">
            <div class="gd-swatch-chip" :style="{ background: color.hex }"></div>
            <div class="gd-swatch-meta">
              <span>{{ color.name }}</span>
              <span>{{ color.hex }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="gd-container gd-section gd-contact">
        <div>
          <p class="gd-eyebrow">04 — Start</p>
          <h2 class="gd-h3">Have something in mind?</h2>
          <p class="gd-lead">
            Tell me what you're building. I'll get back to you within two working
            days with thoughts, questions, and a rough plan.
          </p>
          <ul class="gd-contact-list">
            <li>Design systems & component libraries</li>
            <li>Front-end builds in Vue</li>
            <li>Fast, focused prototypes</li>
          </ul>
        </div>

        <form class="gd-form" @submit.prevent="submitForm">
          <div>
            <label class="gd-label" for="gd-name">Your name</label>
            <input id="gd-name" v-model="form.name" class="gd-input" type="text" placeholder="Ada Lovelace" required />
          </div>
          <div>
            <label class="gd-label" for="gd-email">Email</label>
            <input id="gd-email" v-model="form.email" class="gd-input" type="email" placeholder="you@xxxx.com" required />
          </div>
          <div>
            <label class="gd-label" for="gd-message">What are you building?</label>
            <textarea id="gd-message" v-model="form.message" class="gd-textarea" placeholder="A short brief is plenty…" required></textarea>
          </div>
          <button class="gd-btn" type="submit">
            Get Started <ArrowUpRight class="w-4 h-4" />
          </button>
          <p v-if="sent" class="gd-form-note">
            <Check class="inline-block w-4 h-4 align-[-2px]" /> Thanks — your brief is noted.
          </p>
        </form>
      </section>
    </main>

    <footer class="gd-footer">
      <div class="gd-container gd-footer-inner">
        <span>gridline. — an original system built from a design brief.</span>
        <span>Oswald / Roboto · #82B440 · #5C0ABE</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { Sun, Moon, ArrowUpRight, Check } from 'lucide-vue-next'
import '@/assets/styles/gridline.css'

import ecommerce from '@/assets/images/ecommerce.png'
import kazihub from '@/assets/images/kazihub.png'
import farmer from '@/assets/images/farmer.png'
import hotel from '@/assets/images/hotel.png'
import lms from '@/assets/images/lms.png'
import moviehub from '@/assets/images/moviehub.png'

const dark = ref(false)
const sent = ref(false)
const form = reactive({ name: '', email: '', message: '' })

const work = [
  { title: 'Commerce Platform', category: 'Web', image: ecommerce, text: 'A storefront built for speed and clarity.' },
  { title: 'Team Hub', category: 'Product', image: kazihub, text: 'A calm workspace for busy teams.' },
  { title: 'Farm Market', category: 'Web', image: farmer, text: 'Connecting growers with their customers.' },
  { title: 'Stay & Book', category: 'Mobile', image: hotel, text: 'A booking flow with zero friction.' },
  { title: 'Learning Space', category: 'Platform', image: lms, text: 'Course content, neatly organised.' },
  { title: 'Movie Library', category: 'Web', image: moviehub, text: 'A catalog that puts content first.' },
]

const principles = [
  {
    title: 'Grid first',
    text: 'Four pixels is the smallest unit. Spacing, radius, and rhythm all resolve to the same scale.',
  },
  {
    title: 'Color with purpose',
    text: 'Green leads the eye, purple marks the brand moments, and neutrals keep the hierarchy calm and readable.',
  },
  {
    title: 'Flat by default',
    text: 'Borders define structure. Depth appears only on interaction, and focus is always visible.',
  },
]

const swatches = [
  { name: 'Primary', hex: '#82B440' },
  { name: 'Accent', hex: '#5C0ABE' },
  { name: 'Surface', hex: '#FFFFFF' },
  { name: 'Elevated', hex: '#F2F2F2' },
  { name: 'Text', hex: '#000000' },
  { name: 'Muted', hex: '#999999' },
]

const submitForm = () => {
  sent.value = true
}
</script>
