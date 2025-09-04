
function disableListUnderline() {
    let allUnderlineSpans = document.querySelectorAll('.list-underline');
    allUnderlineSpans.forEach((item) => {
        item.classList.remove('active');
    });
}

let allCategeory = document.getElementById('all');
allCategeory.addEventListener('click', () => {
    disableListUnderline();
    document.querySelector('#all span').classList.add('active');
});

let beefCategeory = document.getElementById('beef');
beefCategeory.addEventListener('click', () => {
    disableListUnderline();
    document.querySelector('#beef span').classList.add('active');
});

let chickenCategeory = document.getElementById('chicken');
chickenCategeory.addEventListener('click', () => {
    disableListUnderline();
    document.querySelector('#chicken span').classList.add('active');
});

let vegetarianCategeory = document.getElementById('vegetarian');
vegetarianCategeory.addEventListener('click', () => {
    disableListUnderline();
    document.querySelector('#vegetarian span').classList.add('active');
});

let specialityCategeory = document.getElementById('speciality');
specialityCategeory.addEventListener('click', () => {
    disableListUnderline();
    document.querySelector('#speciality span').classList.add('active');
});

let extremeCategeory = document.getElementById('extreme');
extremeCategeory.addEventListener('click', () => {
    disableListUnderline();
    document.querySelector('#extreme span').classList.add('active');
});

let seaFoodCategeory = document.getElementById('sea-food');
seaFoodCategeory.addEventListener('click', () => {
    disableListUnderline();
    document.querySelector('#sea-food span').classList.add('active');
});

let moreCategories = document.getElementById('more');
moreCategories.addEventListener('mouseover', () => {
    document.getElementById('subcategory').style.display = 'block';
});

moreCategories.addEventListener('mouseout', () => {
    document.getElementById('subcategory').style.display = 'none';
});