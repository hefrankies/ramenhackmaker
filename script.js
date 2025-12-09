// Ingredient pools for generating hacks
const hacks = {
    protein: [
        'A soft-boiled egg (Ajitama style)',
        'Crispy fried SPAM or hot dogs',
        'Sliced beef or pork belly',
        'A handful of frozen dumplings (Mandu)'
    ],
    fat_dairy: [
        'A slice of American/Cheddar cheese',
        'A drizzle of sesame oil or chili oil',
        'A pat of butter',
        'A splash of heavy cream or milk'
    ],
    vegetable_acid: [
        'A serving of sour kimchi',
        'Fresh scallions and garlic',
        'Torn Nori (seaweed sheets)',
        'A dash of vinegar or lime juice'
    ]
};

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateHack() {
    const baseEl = document.getElementById('base-ramyun');
    const selectedRamyun = baseEl.options[baseEl.selectedIndex].text;

    const selectedProtein = getRandomItem(hacks.protein);
    const selectedFat = getRandomItem(hacks.fat_dairy);
    const selectedVeg = getRandomItem(hacks.vegetable_acid);

    const recipeHTML = `
        <p><strong>Base:</strong> ${selectedRamyun}</p>
        <p><strong>Your Custom Hack</strong></p>
        <ul>
            <li><strong>Protein boost:</strong> ${selectedProtein}</li>
            <li><strong>Richness & flavor:</strong> ${selectedFat}</li>
            <li><strong>Freshness & crunch:</strong> ${selectedVeg}</li>
        </ul>
        <h3>💡 Cooking Tip</h3>
        <p>Add the protein halfway through cooking; add the fat and fresh elements right before serving to keep texture.</p>
    `;

    const display = document.getElementById('recipe-display');
    display.innerHTML = recipeHTML;
    display.querySelectorAll('strong').forEach(s => s.setAttribute('aria-hidden', 'false'));
}

// Attach to button after DOM loads
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('generate-btn');
    if (btn) btn.addEventListener('click', generateHack);
});