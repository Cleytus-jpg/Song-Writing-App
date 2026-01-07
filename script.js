// ===== LYRIC SORTER =====

// Get DOM elements for lyric sorter
const lyricsInput = document.getElementById('lyrics-input');
const sortTypeSelect = document.getElementById('sort-type');
const sortBtn = document.getElementById('sort-btn');
const clearSortBtn = document.getElementById('clear-sort-btn');
const sortedOutput = document.getElementById('sorted-output');

// Sort lyrics function
function sortLyrics() {
    const lyrics = lyricsInput.value.trim();
    
    if (!lyrics) {
        sortedOutput.textContent = 'Please enter some lyrics to sort.';
        sortedOutput.classList.add('empty');
        return;
    }

    const lines = lyrics.split('\n').filter(line => line.trim() !== '');
    const sortType = sortTypeSelect.value;
    let sortedLines = [];

    switch(sortType) {
        case 'alphabetical':
            sortedLines = [...lines].sort((a, b) => 
                a.toLowerCase().localeCompare(b.toLowerCase())
            );
            break;
        
        case 'reverse-alphabetical':
            sortedLines = [...lines].sort((a, b) => 
                b.toLowerCase().localeCompare(a.toLowerCase())
            );
            break;
        
        case 'length-asc':
            sortedLines = [...lines].sort((a, b) => a.length - b.length);
            break;
        
        case 'length-desc':
            sortedLines = [...lines].sort((a, b) => b.length - a.length);
            break;
        
        case 'reverse':
            sortedLines = [...lines].reverse();
            break;
        
        case 'shuffle':
            // Fisher-Yates shuffle algorithm for true randomization
            sortedLines = [...lines];
            for (let i = sortedLines.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [sortedLines[i], sortedLines[j]] = [sortedLines[j], sortedLines[i]];
            }
            break;
        
        default:
            sortedLines = lines;
    }

    sortedOutput.textContent = sortedLines.join('\n');
    sortedOutput.classList.remove('empty');
}

// Clear lyric sorter
function clearLyricSorter() {
    lyricsInput.value = '';
    sortedOutput.textContent = '';
    sortedOutput.classList.add('empty');
}

// Event listeners for lyric sorter
sortBtn.addEventListener('click', sortLyrics);
clearSortBtn.addEventListener('click', clearLyricSorter);

// ===== ORIGINAL SONG CREATOR =====

// Rhyme dictionary - common rhymes for demonstration
const rhymeDatabase = {
    'love': ['above', 'dove', 'shove', 'glove', 'of'],
    'heart': ['start', 'part', 'art', 'chart', 'smart', 'dart'],
    'night': ['light', 'right', 'sight', 'flight', 'might', 'bright', 'fight', 'tight'],
    'day': ['way', 'say', 'play', 'stay', 'may', 'gray', 'ray', 'bay'],
    'time': ['rhyme', 'climb', 'prime', 'chime', 'lime', 'mime'],
    'dream': ['stream', 'beam', 'team', 'cream', 'seem', 'gleam'],
    'sky': ['fly', 'high', 'bye', 'cry', 'dry', 'eye', 'my', 'try', 'why'],
    'blue': ['true', 'new', 'you', 'through', 'flew', 'grew', 'knew', 'drew'],
    'mind': ['find', 'kind', 'blind', 'behind', 'wind', 'signed'],
    'soul': ['whole', 'goal', 'control', 'role', 'toll', 'coal', 'bowl'],
    'rain': ['pain', 'gain', 'main', 'chain', 'train', 'plain', 'stain'],
    'sun': ['run', 'fun', 'done', 'one', 'gun', 'won', 'begun'],
    'fire': ['desire', 'higher', 'wire', 'tire', 'inspire', 'admire'],
    'cold': ['hold', 'gold', 'bold', 'told', 'old', 'fold', 'sold'],
    'home': ['roam', 'dome', 'foam', 'chrome', 'poem'],
    'song': ['long', 'strong', 'wrong', 'belong', 'along'],
    'life': ['strife', 'wife', 'knife', 'rife'],
    'world': ['swirled', 'twirled', 'hurled', 'unfurled'],
    'hope': ['cope', 'rope', 'slope', 'scope']
};

// Word banks for inspiration
const wordBanks = {
    emotions: [
        'love', 'joy', 'sadness', 'anger', 'fear', 'hope', 'desire', 
        'passion', 'longing', 'heartbreak', 'euphoria', 'melancholy',
        'ecstasy', 'yearning', 'bliss', 'sorrow', 'rage', 'peace'
    ],
    nature: [
        'sky', 'ocean', 'mountain', 'river', 'forest', 'sun', 'moon',
        'stars', 'rain', 'wind', 'clouds', 'thunder', 'lightning',
        'flowers', 'trees', 'waves', 'storm', 'dawn', 'dusk'
    ],
    time: [
        'yesterday', 'tomorrow', 'forever', 'moment', 'eternity', 
        'midnight', 'sunrise', 'sunset', 'dawn', 'dusk', 'seasons',
        'memories', 'future', 'past', 'present', 'now', 'then'
    ],
    actions: [
        'dancing', 'running', 'flying', 'falling', 'rising', 'singing',
        'dreaming', 'hoping', 'waiting', 'searching', 'finding', 'losing',
        'breaking', 'healing', 'fighting', 'loving', 'crying', 'laughing'
    ]
};

// Get DOM elements for song creator
const structureButtons = document.querySelectorAll('.structure-btn');
const rhymeInput = document.getElementById('rhyme-input');
const findRhymesBtn = document.getElementById('find-rhymes-btn');
const rhymeSuggestions = document.getElementById('rhyme-suggestions');
const categoryButtons = document.querySelectorAll('.category-btn');
const wordBankDisplay = document.getElementById('word-bank-display');
const songWorkspace = document.getElementById('song-workspace');
const songTitle = document.getElementById('song-title');
const clearSongBtn = document.getElementById('clear-song-btn');
const exportSongBtn = document.getElementById('export-song-btn');

// Add song structure sections
structureButtons.forEach(button => {
    button.addEventListener('click', () => {
        const structureType = button.dataset.structure;
        const sectionLabel = structureType.charAt(0).toUpperCase() + 
                           structureType.slice(1).replace('-', ' ');
        
        const sectionHTML = `<div class="song-section" contenteditable="true">
            <div class="section-label">[${sectionLabel}]</div>
            <div>Click here to write your ${sectionLabel.toLowerCase()}...</div>
        </div>`;
        
        songWorkspace.innerHTML += sectionHTML;
        
        // Scroll to the newly added section
        songWorkspace.scrollTop = songWorkspace.scrollHeight;
    });
});

// Simple rhyme finder using phonetic patterns
function findRhymes(word) {
    word = word.toLowerCase().trim();
    
    if (!word) {
        rhymeSuggestions.innerHTML = '<em style="color: #999;">Enter a word to find rhymes</em>';
        return;
    }

    // Check if word exists in our database
    if (rhymeDatabase[word]) {
        displayRhymes(rhymeDatabase[word]);
        return;
    }

    // Generate potential rhymes based on word ending
    const ending = word.slice(-2); // Get last 2 characters
    const potentialRhymes = [];

    // Search through common words for similar endings
    const commonWords = [
        'be', 'me', 'see', 'free', 'tree',
        'go', 'show', 'know', 'flow', 'glow',
        'make', 'take', 'break', 'shake', 'wake',
        'all', 'call', 'fall', 'wall', 'tall',
        'keep', 'deep', 'sleep', 'weep', 'leap',
        'shine', 'mine', 'line', 'fine', 'pine',
        'back', 'track', 'black', 'pack', 'lack',
        'away', 'stay', 'day', 'way', 'say',
        'more', 'door', 'floor', 'shore', 'store',
        'feel', 'real', 'deal', 'heal', 'steal'
    ];

    for (let checkWord of commonWords) {
        if (checkWord !== word && checkWord.endsWith(ending)) {
            potentialRhymes.push(checkWord);
        }
    }

    // If we found rhymes, display them
    if (potentialRhymes.length > 0) {
        displayRhymes(potentialRhymes);
    } else {
        // Generate rhymes based on similar ending sounds
        const lastThree = word.slice(-3);
        const suggestions = generateRhymeSuggestions(lastThree);
        displayRhymes(suggestions);
    }
}

// Generate rhyme suggestions based on ending
function generateRhymeSuggestions(ending) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    const consonants = ['b', 'd', 'f', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'w'];
    const suggestions = [];

    // Generate simple rhymes by replacing first consonant
    for (let consonant of consonants) {
        suggestions.push(consonant + ending);
    }

    return suggestions.slice(0, 8); // Return first 8 suggestions
}

// Display rhyme suggestions
function displayRhymes(rhymes) {
    rhymeSuggestions.innerHTML = '';
    
    if (rhymes.length === 0) {
        rhymeSuggestions.innerHTML = '<em style="color: #999;">No rhymes found</em>';
        return;
    }

    rhymes.forEach(rhyme => {
        const rhymeElement = document.createElement('span');
        rhymeElement.className = 'rhyme-word';
        rhymeElement.textContent = rhyme;
        rhymeElement.addEventListener('click', () => {
            insertTextIntoWorkspace(rhyme + ' ');
        });
        rhymeSuggestions.appendChild(rhymeElement);
    });
}

// Find rhymes event listener
findRhymesBtn.addEventListener('click', () => {
    findRhymes(rhymeInput.value);
});

// Allow Enter key to find rhymes
rhymeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        findRhymes(rhymeInput.value);
    }
});

// Word bank category selection
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Display words for selected category
        const category = button.dataset.category;
        displayWordBank(category);
    });
});

// Display word bank
function displayWordBank(category) {
    wordBankDisplay.innerHTML = '';
    
    const words = wordBanks[category];
    
    words.forEach(word => {
        const wordElement = document.createElement('span');
        wordElement.className = 'word-tag';
        wordElement.textContent = word;
        wordElement.addEventListener('click', () => {
            insertTextIntoWorkspace(word + ' ');
        });
        wordBankDisplay.appendChild(wordElement);
    });
}

// Insert text into workspace at cursor position
function insertTextIntoWorkspace(text) {
    songWorkspace.focus();
    
    const selection = window.getSelection();
    
    // Check if a valid selection exists
    if (selection.rangeCount === 0) {
        // If no selection, append to the end
        songWorkspace.innerText += text;
        return;
    }
    
    const range = selection.getRangeAt(0);
    range.deleteContents();
    
    const textNode = document.createTextNode(text);
    range.insertNode(textNode);
    
    // Move cursor after inserted text
    range.setStartAfter(textNode);
    range.setEndAfter(textNode);
    selection.removeAllRanges();
    selection.addRange(range);
}

// Clear song workspace
clearSongBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear your song? This cannot be undone.')) {
        songWorkspace.innerHTML = '';
        songTitle.value = '';
    }
});

// Export song as text file
exportSongBtn.addEventListener('click', () => {
    const title = songTitle.value.trim() || 'My Song';
    const content = songWorkspace.innerText;
    
    if (!content.trim()) {
        alert('Your song is empty! Write something first.');
        return;
    }

    const fullContent = `${title}\n${'='.repeat(title.length)}\n\n${content}`;
    
    const blob = new Blob([fullContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert(`Song "${title}" exported successfully!`);
});

// Initialize with emotions word bank
displayWordBank('emotions');
