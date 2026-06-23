<template>
    <section class="w-full bg-[#100E1D]">
        <div class="max-w-[1280px] mx-auto">
            <img src="/Group1.svg" alt="" class="py-[47px]">
            <div class="flex itmes-center justify-center gap-[28px] py-[26px]">
                <div class="bg-[#FFFFFF0D]  w-[408px] rounded-[10px] py-[20px] px-[24px]">
                    <div class="flex items-center justifly-center">
                        <img src="../assets/advantages.title.svg" alt="">
                        <img src="../assets/Lightbulb Bolt.svg" alt="">
                    </div>
                    <p class="text-white text-[16px] font-[500]">Предоставляем гарантию на производимую
                        продукцию до 3-х лет</p>
                </div>
                <div class="bg-[#FFFFFF0D] w-[408px] rounded-[10px] py-[20px] px-[24px]">
                    <div class="flex items-center justifly-center ">
                        <img src="../assets/advantages.title.svg" alt="">
                        <img src="../assets/Lightbulb Bolt.svg" alt="">
                    </div>
                    <p class="text-white text-[16px] font-[500]">Предоставляем гарантию на производимую
                        продукцию до 3-х лет</p>
                </div>
                <div class="bg-[#FFFFFF0D] w-[408px] rounded-[10px] py-[20px] px-[24px]">
                    <div class="flex items-center justifly-center ">
                        <img src="../assets/advantages.title.svg" alt="">
                        <img src="../assets/Lightbulb Bolt.svg" alt="">
                    </div>
                    <p class="text-white text-[16px] font-[500]">Предоставляем гарантию на производимую
                        продукцию до 3-х лет</p>
                </div>
            </div>
            <div class="flex itmes-center justify-center gap-[28px]">
                <div class="bg-[#FFFFFF0D]  w-[408px] rounded-[10px] py-[20px] px-[24px]">
                    <div class="flex items-center justifly-center">
                        <img src="../assets/advantages.title.svg" alt="">
                        <img src="../assets/Lightbulb Bolt.svg" alt="">
                    </div>
                    <p class="text-white text-[16px] font-[500]">Предоставляем гарантию на производимую
                        продукцию до 3-х лет</p>
                </div>
                <div class="bg-[#FFFFFF0D] w-[408px] rounded-[10px] py-[20px] px-[24px]">
                    <div class="flex items-center justifly-center ">
                        <img src="../assets/advantages.title.svg" alt="">
                        <img src="../assets/Lightbulb Bolt.svg" alt="">
                    </div>
                    <p class="text-white text-[16px] font-[500]">Предоставляем гарантию на производимую
                        продукцию до 3-х лет</p>
                </div>
                <div class="bg-[#FFFFFF0D] w-[408px] rounded-[10px] py-[20px] px-[24px]">
                    <div class="flex items-center justifly-center ">
                        <img src="../assets/advantages.title.svg" alt="">
                        <img src="../assets/Lightbulb Bolt.svg" alt="">
                    </div>
                    <p class="text-white text-[16px] font-[500]">Предоставляем гарантию на производимую
                        продукцию до 3-х лет</p>
                </div>
            </div>
            <div class="flex items-start justify-between gap-[122px]">

                <div class="flex-1">
                    <img src="/info-h1.svg" alt="" class="mb-[33px]">

                    <div class="space-y-3">
                        <div v-for="(item, index) in faqList" :key="index"
                            class="group bg-[#181622] border border-[#2b293a]/30 rounded-[10px] overflow-hidden cursor-pointer transition-all duration-300">
                            <div class="flex items-center justify-between py-[19px] px-[15px] select-none">
                                <p class="text-white text-[18px] font-light">{{ item.question }}</p>
                                <img src="/info-down.svg" alt="arrow"
                                    class="transition-transform duration-300 group-hover:rotate-180">
                            </div>

                            <div
                                class="max-h-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-[500px]">
                                <div
                                    class="px-[15px] pb-[19px] text-gray-400 text-[15px] leading-relaxed border-t border-[#2b293a]/50 pt-2">
                                    {{ item.answer }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex-shrink-0 sticky top-10">
                    <img src="/info-ice.svg" alt="ice icons" class="w-full h-auto">
                </div>

            </div>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'

const faqList = ref([
    {
        question: 'Можно ли заказать свой дизайн?',
        answer: 'Lorem ipsum phasellus in et magna imperdiet volutpat vivamus nibh amet lectus ornare sed at in sapien curabitur viverra tincidunt est in egestas felis eget donec neque sollicitudin nulla tristique rhoncus in ullamcorper lobortis commodo id dui elementum blandit ac.'
    },
    {
        question: 'Какие у вас есть цвета неона?',
        answer: 'Lorem ipsum phasellus in et magna imperdiet volutpat vivamus nibh amet lectus ornare sed at in sapien curabitur viverra tincidunt est in egestas felis eget donec neque sollicitudin nulla tristique rhoncus in ullamcorper lobortis commodo id dui elementum blandit ac.'
    },
    {
        question: 'Сколько стоит доставка?',
        answer: 'Lorem ipsum phasellus in et magna imperdiet volutpat vivamus nibh amet lectus ornare sed at in sapien curabitur viverra tincidunt est in egestas felis eget donec neque sollicitudin nulla tristique rhoncus in ullamcorper lobortis commodo id dui elementum blandit ac.'
    },
    {
        question: 'Как купить вывеску? Способы оплаты',
        answer: 'Lorem ipsum phasellus in et magna imperdiet volutpat vivamus nibh amet lectus ornare sed at in sapien curabitur viverra tincidunt est in egestas felis eget donec neque sollicitudin nulla tristique rhoncus in ullamcorper lobortis commodo id dui elementum blandit ac.'
    },
    {
        question: 'Какой срок изготовления?',
        answer: 'Lorem ipsum phasellus in et magna imperdiet volutpat vivamus nibh amet lectus ornare sed at in sapien curabitur viverra tincidunt est in egestas felis eget donec neque sollicitudin nulla tristique rhoncus in ullamcorper lobortis commodo id dui elementum blandit ac.'
    },
    {
        question: 'Можно ли сделать дешевле?',
        answer: 'Lorem ipsum phasellus in et magna imperdiet volutpat vivamus nibh amet lectus ornare sed at in sapien curabitur viverra tincidunt est in egestas felis eget donec neque sollicitudin nulla tristique rhoncus in ullamcorper lobortis commodo id dui elementum blandit ac.'
    }
])
</script>