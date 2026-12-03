<template>
  <div class="min-h-screen flex text-slate-100">
    <!-- Mobile overlay -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 bg-slate-950/60 z-40 md:hidden"
      @click="sidebarOpen = false"
    />

    <!-- Sidebar -->
    <aside
      class="fixed md:sticky md:top-0 inset-y-0 left-0 z-50 w-64 h-screen shrink-0
             bg-slate-900 border-r border-slate-700/70 flex flex-col
             transform transition-transform duration-300 md:translate-x-0"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="p-5 border-b border-slate-700/70 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-400/15 border border-emerald-300/25
                      flex items-center justify-center text-xl">
            ⚙️
          </div>
          <div>
            <p class="font-bold text-white leading-tight">Portfolio Admin</p>
            <p class="text-xs text-slate-400">Content manager</p>
          </div>
        </div>
        <button class="md:hidden text-slate-400 hover:text-white" @click="sidebarOpen = false">✕</button>
      </div>

      <nav class="flex-1 p-3 space-y-1 overflow-y-auto">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition"
          :class="active === tab.key
            ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/25'
            : 'text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent'"
          @click="select(tab.key)"
        >
          <component :is="tab.icon" class="w-4 h-4 shrink-0" />
          <span>{{ tab.label }}</span>
        </button>
      </nav>

      <div class="p-3 border-t border-slate-700/70 space-y-1">
        <a
          href="/"
          target="_blank"
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                 text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <ExternalLink class="w-4 h-4" />
          <span>View portfolio</span>
        </a>
        <button
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                 text-rose-300 hover:bg-rose-500/10 transition"
          @click="logout"
        >
          <LogOut class="w-4 h-4" />
          <span>Log out</span>
        </button>
      </div>
    </aside>

    <!-- Main column -->
    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 flex items-center gap-3 px-4 sm:px-8 py-4
                      bg-slate-900/95 backdrop-blur border-b border-slate-700/70">
        <button class="md:hidden text-slate-300 hover:text-white" @click="sidebarOpen = true">
          <Menu class="w-5 h-5" />
        </button>
        <div>
          <p class="text-xs text-slate-400">Dashboard / {{ activeTab.label }}</p>
          <h1 class="text-lg font-semibold text-white leading-tight">{{ activeTab.label }}</h1>
        </div>
        <div class="ml-auto flex items-center gap-3">
          <span class="text-xs text-slate-400 hidden sm:block">
            Signed in as <b class="text-slate-200">{{ auth.user?.username || 'admin' }}</b>
          </span>
          <button class="admin-btn-ghost" @click="logout">
            <LogOut class="w-4 h-4" />
            <span class="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <main class="flex-1 p-4 sm:p-8">
        <component
          :is="activeTab.component"
          :key="activeTab.key"
          v-bind="activeTab.props || {}"
        />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  User,
  FolderOpen,
  Code2,
  Briefcase,
  GraduationCap,
  ListTree,
  ExternalLink,
  LogOut,
  Menu,
} from 'lucide-vue-next'
import { useAuthStore } from '@/stores/index'
import ProfileManager from '@/components/admin/ProfileManager.vue'
import ResourceManager from '@/components/admin/ResourceManager.vue'

const auth = useAuthStore()
const router = useRouter()

const active = ref('profile')
const sidebarOpen = ref(false)

const tabs = [
  { key: 'profile', label: 'Profile', icon: User, component: ProfileManager },
  { key: 'projects', label: 'Projects', icon: FolderOpen, component: ResourceManager, props: { resource: 'projects' } },
  { key: 'skills', label: 'Skills', icon: Code2, component: ResourceManager, props: { resource: 'skills' } },
  { key: 'experience', label: 'Experience', icon: Briefcase, component: ResourceManager, props: { resource: 'experience' } },
  { key: 'education', label: 'Education', icon: GraduationCap, component: ResourceManager, props: { resource: 'education' } },
  { key: 'topics', label: 'Skill Topics', icon: ListTree, component: ResourceManager, props: { resource: 'topics' } },
]

const activeTab = computed(() => tabs.find((tab) => tab.key === active.value) || tabs[0])

const select = (key) => {
  active.value = key
  sidebarOpen.value = false
}

const logout = async () => {
  await auth.logout()
  router.replace('/admin/login')
}
</script>
