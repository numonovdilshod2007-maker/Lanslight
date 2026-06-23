<template>
    <header class="header bg-[#030105] opacity-40%">
        <nav class="header-nav flex justify-between items-center max-w-[1280px] mx-auto">
            <ul class="flex items-center">
                <li>
                    <a href="">
                        <img src="/logo 1.svg" alt="Logo">
                    </a>
                </li>
                <li>
                    <a href="">
                        <img src="/header-socila-link.svg" alt="Social Link">
                    </a>
                </li>
            </ul>
            <ul class="flex items-center gap-[16px] text-[16px] text-[#FFFFFF] font-[400] py-[12px] px-[14px] ">
                <li>
                    <router-link to="/">Главная</router-link>
                </li>
                <li>
                    <router-link to="/catalog">Каталог</router-link>
                </li>
                <li>
                    <a href="">Блог</a>
                </li>
                <li>
                    <a href="">Контакты</a>
                </li>
            </ul>
            <ul class="flex items-center gap-[16px]">

                <li><a href="">
                        <img src="/mail.svg" alt="Email">
                    </a>
                </li>
                <li>
                    <button
                        class="text-black py-2 px-4 bg-[#A7F2FF] hover:bg-[#A7F2FF] rounded-[10px] text-black">Заказать</button>
                </li>
            </ul>
        </nav>
    </header>
</template>