<template>
    <section class="min-h-screen bg-[#060713] text-white font-sans flex items-center justify-center p-4 md:p-8">
        <div
            class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden border border-gray-800 shadow-2xl">

            <div class="bg-[#0b0c1e] p-6 md:p-10 flex flex-col justify-between gap-8">
                <div>
                    <h2
                        class="text-2xl md:text-3xl font-extrabold uppercase tracking-wider mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(34,111,255,0.5)]">
                        Конструктор
                    </h2>

                    <div class="grid grid-cols-2 bg-[#12142d] p-1 rounded-full mb-6 border border-gray-800">
                        <button
                            class="py-2.5 px-4 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-pink-500 text-sm font-medium rounded-full transition-all shadow-[0_0_10px_rgba(236,72,153,0.3)]">
                            Надпись
                        </button>
                        <button
                            class="py-2.5 px-4 text-sm font-medium text-gray-400 hover:text-white rounded-full transition-all">
                            Изображение
                        </button>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        <div class="sm:col-span-2">
                            <label class="block text-xs text-gray-400 mb-1.5 pl-1">Ваш текст</label>
                            <input type="text" placeholder="Ваш текст"
                                class="w-full bg-[#12142d] border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-all">
                        </div>
                        <div>
                            <label class="block text-xs text-gray-400 mb-1.5 pl-1">Шрифт</label>
                            <select
                                class="w-full bg-[#12142d] border border-gray-800 rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-purple-500 transition-all appearance-none cursor-pointer">
                                <option>NEONEON</option>
                                <option>MONOSPACE</option>
                            </select>
                        </div>
                    </div>

                    <div class="bg-[#12142d] border border-gray-800 rounded-2xl p-4 mb-6">
                        <div class="flex justify-between items-center mb-1">
                            <span class="text-xs text-gray-400">Высота букв</span>
                        </div>
                        <input type="range" min="8" max="30" value="11"
                            class="w-full accent-cyan-400 my-2 cursor-pointer">
                        <p class="text-[11px] text-gray-500">
                            <span class="text-gray-300 font-medium">8-11 см</span> • Подойдёт для детской или спальни
                        </p>
                    </div>

                    <div class="mb-6">
                        <label class="block text-xs text-gray-400 mb-1.5 pl-1">Описание</label>
                        <input type="text" placeholder="Расскажите, как должна выглядеть вывеска"
                            class="w-full bg-transparent border-b border-gray-800 py-2 text-sm focus:outline-none focus:border-purple-500 transition-all">
                    </div>

                    <div class="mb-6">
                        <span class="block text-xs text-gray-400 mb-3">Цвет <span
                                class="text-[10px] text-gray-500 font-normal ml-2">Мы также можем сделать вывеску из
                                нескольких цветов</span></span>
                        <div class="flex flex-wrap gap-2.5 items-center">
                            <button
                                class="w-7 h-7 rounded-full bg-white ring-2 ring-transparent hover:scale-110 transition-all"></button>
                            <button
                                class="w-7 h-7 rounded-full bg-yellow-400 ring-2 ring-transparent hover:scale-110 transition-all"></button>
                            <button
                                class="w-7 h-7 rounded-full bg-orange-500 ring-2 ring-transparent hover:scale-110 transition-all"></button>
                            <button
                                class="w-7 h-7 rounded-full bg-red-500 ring-2 ring-transparent hover:scale-110 transition-all"></button>
                            <button
                                class="w-7 h-7 rounded-full bg-cyan-300 ring-4 ring-cyan-500/50 scale-110 transition-all flex items-center justify-center">
                                <svg class="w-4 h-4 text-slate-900" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                        d="M5 13l4 4L19 7"></path>
                                </svg>
                            </button>
                            <button
                                class="w-7 h-7 rounded-full bg-green-500 ring-2 ring-transparent hover:scale-110 transition-all"></button>
                            <button
                                class="w-7 h-7 rounded-full bg-pink-400 ring-2 ring-transparent hover:scale-110 transition-all"></button>
                            <button
                                class="w-7 h-7 rounded-full bg-purple-600 ring-2 ring-transparent hover:scale-110 transition-all"></button>
                            <button
                                class="w-7 h-7 rounded-full bg-indigo-600 ring-2 ring-transparent hover:scale-110 transition-all"></button>
                        </div>
                    </div>

                    <div class="grid grid-cols-3 gap-3 text-center mb-8">
                        <div class="bg-[#12142d] border border-gray-800 rounded-xl p-2.5">
                            <span class="block text-[10px] text-gray-500 uppercase">Длина</span>
                            <span class="text-xs font-bold">39 СМ</span>
                        </div>
                        <div class="bg-[#12142d] border border-gray-800 rounded-xl p-2.5">
                            <span class="block text-[10px] text-gray-500 uppercase">Высота</span>
                            <span class="text-xs font-bold">39 СМ</span>
                        </div>
                        <div class="bg-[#12142d] border border-gray-800 rounded-xl p-2.5 flex flex-col justify-center">
                            <span class="block text-[9px] text-gray-500 line-through">16.999 P</span>
                            <span class="text-xs font-bold text-cyan-400">14.999 Р</span>
                        </div>
                    </div>
                </div>

                <button
                    class="w-full py-4 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold uppercase tracking-wider rounded-xl transition-all shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:shadow-[0_0_35px_rgba(34,211,238,0.6)]">
                    Заказать
                </button>
            </div>

            <div
                class="relative min-h-[350px] md:min-h-full bg-[#120d26] bg-[url('/konstruktor-bg.svg')] bg-cover bg-center flex items-center justify-center p-8 border-t md:border-t-0 md:border-l border-dashed border-cyan-500/30">

                <div class="absolute inset-0 bg-gradient-to-b from-purple-950/40 to-black/80 mix-blend-multiply"></div>

                <button
                    class="absolute top-6 right-6 px-4 py-1.5 border border-pink-500/50 hover:border-pink-500 text-xs font-medium text-pink-300 rounded-full bg-black/30 backdrop-blur-sm transition-all shadow-[0_0_10px_rgba(236,72,153,0.1)]">
                    Поменять фон
                </button>

                <div class="relative z-10 text-center select-none">
                    <img src="/konstruktor-title.svg" alt="">
                </div>
            </div>

        </div>
    </section>
</template>