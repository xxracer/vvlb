const menuTools = document.querySelector('.menu-tools');
const menuSearch = document.querySelector('#menu-search');
const menuFilters = [...document.querySelectorAll('.menu-filters button')];
const menuCategories = [...document.querySelectorAll('.menu-category')];
let selectedCategory = 'all';
function filterMenu() {
  const query = menuSearch.value.trim().toLocaleLowerCase();
  let count = 0;
  for (const category of menuCategories) {
    let categoryCount = 0;
    for (const group of category.querySelectorAll('.menu-group')) {
      let groupCount = 0;
      for (const row of group.querySelectorAll('.menu-item')) {
        const visible = (selectedCategory === 'all' || category.dataset.category === selectedCategory) && row.textContent.toLocaleLowerCase().includes(query);
        row.hidden = !visible;
        if (visible) groupCount++;
      }
      group.hidden = groupCount === 0;
      categoryCount += groupCount;
    }
    category.hidden = categoryCount === 0;
    count += categoryCount;
  }
  document.querySelector('#menu-results').textContent = `${count} ${count === 1 ? 'option' : 'options'} shown`;
  document.querySelector('#menu-empty').hidden = count !== 0;
}
for (const button of menuFilters) button.addEventListener('click', () => {
  selectedCategory = button.dataset.category;
  for (const filter of menuFilters) filter.setAttribute('aria-pressed', String(filter === button));
  filterMenu();
});
menuSearch.addEventListener('input', filterMenu);
menuTools.hidden = false;
document.querySelector('.menu-hero .menu-jumps').hidden = true;
filterMenu();
