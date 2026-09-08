/* ============================================================
   blog.js — فیلتر دسته + جستجوی مقالات (client-side)
   ============================================================ */
const BlogPage = {
  cat: 'همه', q: '',

  init() {
    const cats = ['همه', ...new Set(POSTS.map(p => p.cat))];
    document.getElementById('blogCats').innerHTML = cats.map(c => `
      <button data-cat="${c}" class="px-4 py-2.5 text-xs font-bold border transition-colors ${c === this.cat ? 'border-forest-900 bg-forest-900 text-cream-100' : 'border-cream-300 bg-white text-forest-700 hover:border-gold-500'}">${c}</button>`).join('');
    document.getElementById('blogCats').addEventListener('click', e => {
      const b = e.target.closest('[data-cat]'); if (!b) return;
      this.cat = b.dataset.cat;
      document.querySelectorAll('[data-cat]').forEach(x => x.className = `px-4 py-2.5 text-xs font-bold border transition-colors ${x.dataset.cat === this.cat ? 'border-forest-900 bg-forest-900 text-cream-100' : 'border-cream-300 bg-white text-forest-700 hover:border-gold-500'}`);
      this.render();
    });
    document.getElementById('blogSearch').addEventListener('input', e => { this.q = e.target.value.trim(); this.render(); });
    this.render();
  },

  render() {
    const list = POSTS.filter(p => (this.cat === 'همه' || p.cat === this.cat) && (!this.q || (p.title + p.excerpt).includes(this.q)));
    document.getElementById('blogEmpty').classList.toggle('hidden', list.length > 0);
    document.getElementById('blogGrid').innerHTML = list.map(p => `
      <a href="blog-single.html?id=${p.id}" class="group bg-white border border-cream-200 hover:shadow-soft transition-shadow flex flex-col">
        <div class="overflow-hidden aspect-[16/10]">
          <img src="https://picsum.photos/seed/bahar-post${p.id}/640/400" alt="" loading="lazy" class="card-img w-full h-full object-cover">
        </div>
        <div class="p-6 flex-1 flex flex-col">
          <div class="flex items-center gap-3 text-[.68rem] text-gold-600 font-semibold">
            <span>${p.cat}</span><span class="w-1 h-1 rounded-full bg-cream-300"></span><span class="text-forest-700/50">${p.date}</span>
          </div>
          <h2 class="mt-2.5 font-extrabold leading-8 group-hover:text-gold-600 transition-colors">${p.title}</h2>
          <p class="text-sm text-forest-700/70 leading-7 mt-2 line-clamp-3">${p.excerpt}</p>
          <span class="mt-auto pt-5 inline-flex items-center gap-2 text-xs font-bold text-gold-600">
            خواندن در ${faNum(p.mins)} دقیقه <span data-icon="chevL" data-icon-cls="w-3.5 h-3.5"></span>
          </span>
        </div>
      </a>`).join('');
    Components.fillIcons(document.getElementById('blogGrid'));
  },
};