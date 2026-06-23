<template>
    <section class="w-full bg-[#100E1D] py-[120px]">
        <div class="max-w-[1280px] mx-auto px-4">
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
            <div class="flex items-center justify-between">
                <div>
                    <img src="/info-lenta.svg" alt="">
                </div>
                <div>
                    <img src="/info-titles.svg" alt="">
                    <div class="bg-[#181622] rounded-[10px] py-[24px] px-[16px] w-[642px]">
                        <div class="flex itmes-center justify-start ">
                            <img src="/light.svg" alt="">
                            <img src="/info-block-title.svg" alt="">

                        </div>
                        <p class="text-white font-[500] text-[16px]">1 метр гибкого неона потребляет всего 12-14 ВТ
                            электроэнергии. </p>
                    </div>
                    <div class="bg-[#181622] rounded-[10px] py-[24px] px-[16px] w-[642px]">
                        <div class="flex itmes-center justify-start ">
                            <img src="/info-clock.svg" alt="">
                            <img src="/info-block-title2.svg" alt="">

                        </div>
                        <p class="text-white font-[500] text-[16px]">Светодиодный гибкий неон имеет длительный срок
                            эксплуатации от 10 лет. </p>
                    </div>
                    <div class="bg-[#181622] rounded-[10px] py-[24px] px-[16px] w-[642px]">
                        <div class="flex itmes-center justify-start ">
                            <img src="/light.svg" alt="">
                            <img src="/info-block-title.svg" alt="">

                        </div>
                        <p class="text-white font-[500] text-[16px]">1 метр гибкого неона потребляет всего 12-14 ВТ
                            электроэнергии. </p>
                    </div>
                    <div class="bg-[#181622] rounded-[10px] py-[24px] px-[16px] w-[642px]">
                        <div class="flex itmes-center justify-start ">
                            <img src="/light.svg" alt="">
                            <img src="/info-block-title.svg" alt="">

                        </div>
                        <p class="text-white font-[500] text-[16px]">1 метр гибкого неона потребляет всего 12-14 ВТ
                            электроэнергии. </p>
                    </div>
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