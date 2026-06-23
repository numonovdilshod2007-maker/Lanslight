<template>


    <section class="w-full bg-[#100E1D] py-[120px]">
        <div class="max-w-[1280px] mx-auto">
            <div class="flex items-center justify-between">
                <div>
                    <div>
                        <img src="/order-title.svg" alt="">
                    </div>
                    <div class="w-full max-w-3xl flex flex-col gap-6 p-4 font-sans">

                        <div
                            class="bg-[#12141D] border border-white/5 rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10">
                            <form @submit.prevent="console.log('Yuborildi:', form)">

                                <div class="mb-8 relative">
                                    <input v-model="form.name" type="text" placeholder="Имя"
                                        class="w-full bg-transparent border-b border-[#3A3C4A] text-white focus:border-cyan-300 outline-none pb-2 placeholder-[#8A8B94] transition-colors">
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                                    <div class="relative">
                                        <input v-model="form.phone" type="text" placeholder="Телефон"
                                            class="w-full bg-transparent border-b border-[#3A3C4A] text-white focus:border-cyan-300 outline-none pb-2 placeholder-[#8A8B94] transition-colors">
                                    </div>

                                    <div class="relative">
                                        <label class="text-[#8A8B94] text-xs absolute -top-4 left-0">Способ
                                            связи</label>
                                        <select v-model="form.contactMethod"
                                            class="w-full bg-transparent border-b border-[#3A3C4A] text-white focus:border-cyan-300 outline-none pb-2 appearance-none cursor-pointer transition-colors">
                                            <option class="bg-[#12141D] text-white">По телефону</option>
                                            <option class="bg-[#12141D] text-white">Telegram</option>
                                            <option class="bg-[#12141D] text-white">WhatsApp</option>
                                        </select>
                                        <svg class="absolute right-0 top-1 w-4 h-4 text-white pointer-events-none"
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>

                                <div class="mb-10 relative">
                                    <input v-model="form.description" type="text" placeholder="Описание"
                                        class="w-full bg-transparent border-b border-[#3A3C4A] text-white focus:border-cyan-300 outline-none pb-2 placeholder-[#8A8B94] transition-colors">
                                    <p class="text-[#5A5C6A] text-xs mt-3">Расскажите про свою идею и ограничения по
                                        бюджету</p>
                                </div>

                                <button type="submit"
                                    class="w-full bg-[#A5F3FC] text-black font-semibold text-[17px] py-4 rounded-xl shadow-[0_0_30px_rgba(165,243,252,0.3)] hover:shadow-[0_0_45px_rgba(165,243,252,0.5)] transition-all duration-300">
                                    Заказать
                                </button>
                            </form>
                            <div class="flex items-center justify-center mt-[20px] cursor-pointer">
                                <img src="/order-link.svg" alt="">
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <img src="/order.svg" alt="">
                </div>
            </div>
        </div>

    </section>
</template>
<script setup>
import { ref } from 'vue'

const form = ref({
    name: '',
    phone: '',
    contactMethod: 'По телефону',
    description: ''
})
</script>