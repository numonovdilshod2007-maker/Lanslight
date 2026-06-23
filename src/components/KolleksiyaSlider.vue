<template>
  <section class="bg-[#0f1623] px-8 py-10">
    <!-- Title -->
    <h2 class="text-[#a8d8ff] text-xl font-bold uppercase tracking-[4px] mb-7"
        style="text-shadow: 0 0 12px rgba(100,200,255,0.5)">
      Коллекция
    </h2>

    <div class="relative">
      <button
        @click="prev"
        class="absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center text-xl text-[#a8d8ff] border border-[#6ec6ff] bg-[rgba(15,22,35,0.75)] hover:bg-[rgba(110,198,255,0.18)] transition-colors"
      >
        &#8249;
      </button>

      <div class="overflow-hidden">
        <div
          class="flex gap-[10px] transition-transform duration-400 ease-[cubic-bezier(.4,0,.2,1)]"
          :style="{ transform: `translateX(-${current * (cardWidth + 10)}px)` }"
          ref="trackRef"
          @touchstart="onTouchStart"
          @touchend="onTouchEnd"
        >
          <div
            v-for="(item, i) in items"
            :key="i"
            class="relative flex-shrink-0 rounded-xl overflow-hidden cursor-pointer"
            :style="{ width: cardWidth + 'px', aspectRatio: '3/4' }"
          >
            <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover brightness-[0.85] hover:brightness-100 transition-[filter] duration-200"
            />
            <span class="absolute bottom-3 left-3 text-white font-bold text-lg"
                  style="text-shadow: 0 1px 6px rgba(0,0,0,0.7)">
              {{ item.price }}
            </span>
          </div>
        </div>
      </div>

      <!-- Next button -->
      <button
        @click="next"
        class="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center text-xl text-[#a8d8ff] border border-[#6ec6ff] bg-[rgba(15,22,35,0.75)] hover:bg-[rgba(110,198,255,0.18)] transition-colors"
      >
        &#8250;
      </button>
    </div>

    <!-- Dots -->
    <div class="flex justify-center gap-2 mt-5">
      <button
        v-for="(_, i) in dots"
        :key="i"
        @click="goTo(i)"
        class="w-2 h-2 rounded-full transition-colors duration-200"
        :class="i === current ? 'bg-[#6ec6ff]' : 'bg-[#3a4a60]'"
      />
    </div>

    <!-- Catalog button -->
    <button
      class="block mx-auto mt-7 px-12 py-3.5 text-[#d4eeff] text-sm font-medium rounded-lg border border-[#6ec6ff] bg-transparent hover:bg-[rgba(110,198,255,0.12)] hover:text-white transition-colors"
      style="box-shadow: 0 0 16px rgba(100,190,255,0.18)"
    >
      Посмотреть каталог
    </button>
  </section>
  
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const items = ref([
  { image: '/slider-icons.png', title: 'Mahsulot 1', price: '4 890 Р.' },
  { image: '/slider-icons.png', title: 'Mahsulot 2', price: '4 890 Р.' },
  { image: '/slider-icons.png', title: 'Mahsulot 3', price: '4 890 Р.' },
  { image: '/slider-icons.png', title: 'Mahsulot 4', price: '4 890 Р.' },
  { image: '/slider-icons.png', title: 'Mahsulot 5', price: '4 890 Р.' },
  { image: '/slider-icons.png', title: 'Mahsulot 6', price: '4 890 Р.' },
  { image: '/slider-icons.png', title: 'Mahsulot 7', price: '4 890 Р.' },
  { image: '/slider-icons.png', title: 'Mahsulot 8', price: '4 890 Р.' },
  { image: '/slider-icons.png', title: 'Mahsulot 9', price: '4 890 Р.' },
])

const visibleCount = 5
const cardWidth = ref(200)
const trackRef = ref(null)
const current = ref(0)
const touchStartX = ref(0)

const maxSlide = computed(() => items.value.length - visibleCount)
const dots = computed(() => Array(maxSlide.value + 1).fill(null))

function updateCardWidth() {
  if (trackRef.value) {
    const containerW = trackRef.value.parentElement.offsetWidth
    cardWidth.value = Math.floor((containerW - (visibleCount - 1) * 10) / visibleCount)
  }
}

function goTo(idx) {
  current.value = Math.max(0, Math.min(idx, maxSlide.value))
}
function prev() { goTo(current.value - 1) }
function next() { goTo(current.value + 1) }

function onTouchStart(e) { touchStartX.value = e.touches[0].clientX }
function onTouchEnd(e) {
  const diff = touchStartX.value - e.changedTouches[0].clientX
  if (Math.abs(diff) > 40) goTo(current.value + (diff > 0 ? 1 : -1))
}

onMounted(() => {
  updateCardWidth()
  window.addEventListener('resize', updateCardWidth)
})
onUnmounted(() => {
  window.removeEventListener('resize', updateCardWidth)
})
</script>
