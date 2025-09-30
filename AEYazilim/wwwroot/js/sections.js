
<script>
    document.addEventListener('DOMContentLoaded', function () {
    const nav = document.getElementById('navbarSupportedContent');
    const sections = Array.from(document.querySelectorAll('section'));

    // İlk açılışta açık kalacak section id'leri
    const initiallyVisible = [
    "yapayzeka",
    "hukuk",
    "biomedikalteknoloji",
    "webteknoloji",
    "mobilteknoloji",
    "IoT",
    "projeler",
    "iletisim",
    "referanslar"
    ];

    function hideAllSections() {
        sections.forEach(s => s.classList.add('hidden'));
    }

    function showSectionById(id) {
        if (!id) return;
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
    }

    // İlk açılışta sadece belirttiğin sectionlar görünsün
    hideAllSections();
    initiallyVisible.forEach(id => showSectionById(id));

    // Navbar tıklamaları
    nav.addEventListener('click', function (e) {
        const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href') || '';

        if (href.startsWith('#') && href.length > 1) {
        e.preventDefault();
    const targetId = href.slice(1);

    // Navbar tıklanınca: önce tüm sectionları gizle
    hideAllSections();

    // Sadece tıklanan section görünsün
    showSectionById(targetId);

    // Sayfayı tıklanan sectiona kaydır
    document.getElementById(targetId)?.scrollIntoView({behavior: 'smooth' });
        }
    });
});
</script>




   
