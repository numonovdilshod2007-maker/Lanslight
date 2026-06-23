<template>
    <section class="bg-[#100E1D] w-full">

        <div class="max-w-[1280px] mx-auto ">
            <img src="/catalogHero-title.svg" alt="" class="py-[26px]">
            <div class="flex flex-wrap gap-3 itmes-center justify-between">
                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    Все вывески
                </button>

                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    скидки
                </button>

                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    в наличии
                </button>

                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    надписи на русском
                </button>

                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    надписи на английском
                </button>
                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    надписи на стену
                </button>
                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    неоновые лампы
                </button>
                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    неоновые фигуры
                </button>

            </div>
            <h3 class="text-[16px] text-white py-[20px] text-start">Уточните категорию</h3>


            <div class="flex flex-wrap  itmes-center justify-between">
                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    для магазинов табака и vape
                </button>

                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    для кальянных
                </button>

                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    для салонов красоты
                </button>

                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    для lashes студий
                </button>

                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    для brows студий
                </button>
                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    для маникюрных салонов
                </button>
                <button
                    class="px-5 py-2 rounded-full border border-[#2A2C3A] text-white text-sm bg-[#161426] hover:border-purple-500/50 hover:bg-purple-500/5 ">
                    для оптики
                </button>
            </div>

            <div class="flex items-center justify-between py-[26px]">
                <div class="flex items-center gap-[15px]">
                    <p class="text-white text-[16px]">Цвета:</p>
                    <img src="/catalog-color.svg" alt="">
                </div>
                <div
                    class="bg-[#FFFFFF0D]  flex itmes-center justify-center py-[11px] px-[36px] gap-[6px] rounded-[10px]">
                    <img src="/catalog-hero-list.svg" alt="">
                    <button class="text-white">Сортировать</button>
                </div>
            </div>
            <div class="flex items-center justify-center gap-[20px] flex-wrap">
                <div v-for="(product, index) in products" :key="index" class="bg-[#161426] p-3 rounded-2xl">

                    <div>
                        <img :src="product.image" :alt="product.size"
                            class="w-[298px] h-[298px] rounded-xl object-cover text-white" />
                    </div>

                    <div class="flex justify-between items-center mt-3 text-white">
                        <h4 class="font-medium text-[16px]">{{ product.title }}</h4>
                        <p class="text-[#fffff] font-bold text-[16px]">{{ product.oldPrice }} ₽</p>
                        <p class="text-[#E040FB] font-bold text-[16px]">{{ product.price }} ₽</p>

                    </div>
                </div>
              
            </div>
            <div class="flex itmes-center justify-center py-[23px]">
            <button class="border-2 border-solid border-[#E040FB] py-[10px] px-[20px] text-white rounded-[100px]">Показать ещё</button>

            </div>
            <div class="flex itmes-center justify-center">
                <img src="/Group.svg" alt="">
            </div>
        </div>
    </section>
</template>

<script setup>
const products = [
    {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    },
    {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    }, {
        title: "Chill",
        size: "29 х 50 см",
        price: "2999",
        oldPrice: "4000",
        image: "/cihll.svg"
    },
]
</script>