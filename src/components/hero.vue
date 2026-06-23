<template>
    <section
        class="hero w-full h-screen bg-[url('/hero-icons.svg')] bg-cover bg-center bg-no-repeat flex items-center justify-center ">

        <div class="w-full max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col justify-center items-start">

            <h1
                class="text-[44px] md:text-[56px] font-black text-white text-left uppercase leading-[1.1] tracking-wide max-w-[650px]">
                <span class="text-[#C6F6FF] drop-shadow-[0_0_15px_rgba(198,246,255,0.6)]">неоновые вывески</span><br>
                на заказ для дома<br>
                и бизнеса
            </h1>

            <div class="mt-12 flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16 w-full">

                <div class="flex items-center gap-6">
                    <button
                        class="bg-[#8BEAFF] text-black font-bold px-8 py-3.5 rounded-xl shadow-[0_0_20px_rgba(139,234,255,0.5)] hover:bg-[#6eddf7] transition-all text-lg">
                        Заказать
                    </button>

                    <span
                        class="text-[#FF44B7] font-extrabold text-xl tracking-wider uppercase drop-shadow-[0_0_10px_rgba(255,68,183,0.4)]">
                        от 1990 р.
                    </span>
                </div>

                <div
                    class="relative bg-[#111318]/70 backdrop-blur-md border border-white/5 px-6 py-4 rounded-2xl max-w-[280px]">
                    <div class="absolute -top-7 -right-6 w-14 h-14 animate-bounce">
                        <img src="/hero-giftt.svg" alt="Gift" class="h-[50px]" />
                    </div>

                    <h4 class="text-[#8BEAFF] font-black text-xl  uppercase">
                        Скидка 20%
                    </h4>
                    <p class="text-gray-400 text-xs mt-1 leading-normal">
                        на вывески при заказе до 9 мая
                    </p>
                </div>

            </div>
            <div class="w-full max-w-[1280px] mx-auto px-6 py-[120px] md:px-12 mt-16 md:mt-24">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[36px]">

                    <div
                        class="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[120px] transition-all hover:border-white/20">
                        <h3
                            class="text-[#8BEAFF] font-black text-xl md:text-2xl uppercase tracking-wider drop-shadow-[0_0_12px_rgba(139,234,255,0.6)]">
                            Дизайн проект
                        </h3>
                        <p class="text-gray-300 text-sm mt-2 font-medium">
                            И замеры бесплатно
                        </p>
                    </div>

                    <div
                        class="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[120px] transition-all hover:border-white/20">
                        <h3
                            class="text-[#8BEAFF] font-black text-xl md:text-2xl uppercase tracking-wider drop-shadow-[0_0_12px_rgba(139,234,255,0.6)]">
                            Изготовление
                        </h3>
                        <p class="text-gray-300 text-sm mt-2 font-medium">
                            от 1 дня
                        </p>
                    </div>

                    <div
                        class="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[120px] transition-all hover:border-white/20">
                        <h3
                            class="text-[#8BEAFF] font-black text-xl md:text-2xl uppercase tracking-wider drop-shadow-[0_0_12px_rgba(139,234,255,0.6)]">
                            Гарантия
                        </h3>
                        <p class="text-gray-300 text-sm mt-2 font-medium">
                            1 год
                        </p>
                    </div>

                    <div
                        class="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[120px] transition-all hover:border-white/20">
                        <h3
                            class="text-[#8BEAFF] font-black text-xl md:text-2xl uppercase tracking-wider drop-shadow-[0_0_12px_rgba(139,234,255,0.6)]">
                            Рассрочка
                        </h3>
                        <p class="text-gray-300 text-sm mt-2 font-medium">
                            И платежи по долям
                        </p>
                    </div>

                </div>
            </div>
        </div>
    </section>
</template>