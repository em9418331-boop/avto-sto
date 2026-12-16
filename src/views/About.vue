<template>
  <div class="container">
    <h1 class="page-title">О компании “АВТО-СТО”</h1>

    <div class="about-box">
      <h2>Кто мы такие?</h2>
      <p>Компания «АВТО-СТО» — это современный комплекс, объединяющий магазин автозапчастей, автосервис и автомойку. Мы работаем с 2009 года и за это время зарекомендовали себя как надежный партнер для тысяч автовладельцев и организаций.</p>
      <p>Наш ассортимент насчитывает более 12 000 артикулов для отечественных и иностранных автомобилей. Мы предлагаем полный цикл услуг: от подбора детали по VIN-коду до её установки в нашем сервисе и мойки автомобиля.</p>
    </div>

    <h2 class="page-title">Портфолио</h2>
    <div class="portfolio">
      <img src="/apparatura.jpg" alt="Портфолио 1" />
      <img src="/vid.jpg" alt="Портфолио 2" />
      <img src="/interier.jpg" alt="Портфолио 3" />
    </div>
  </div>
</template>

<style scoped>
.about-box { max-width: 620px; margin: 0 auto 50px; border: 2px solid #ffb37a; border-radius: 14px; padding: 26px 30px; text-align: center; }
.about-box h2 { font-size: 16px; margin-bottom: 14px; }
.about-box p { font-size: 13px; color: #555; line-height: 1.7; margin-bottom: 10px; }

.portfolio { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 60px; }
.portfolio img { border: 2px solid var(--orange); border-radius: 14px; height: 170px; width: 100%; object-fit: cover; }

@media (max-width: 700px) { .portfolio { grid-template-columns: 1fr; } }
</style>