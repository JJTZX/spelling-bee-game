// Word Database
const wordDatabase = {
    easy: [
        { 
            word: "cat", 
            hints: {
                category: "Animals",
                firstLetter: "C",
                definition: "A small furry pet that meows",
                sentence: "The ___ chased the mouse"
            },
            pronunciation: "kæt" 
        },
        { 
            word: "dog", 
            hints: {
                category: "Animals",
                firstLetter: "D",
                definition: "Man's best friend that barks",
                sentence: "The ___ wagged its tail happily"
            },
            pronunciation: "dɔg" 
        },
        { 
            word: "sun", 
            hints: {
                category: "Nature",
                firstLetter: "S",
                definition: "Bright star that shines during the day",
                sentence: "The ___ rises in the east"
            },
            pronunciation: "sʌn" 
        },
        { 
            word: "moon", 
            hints: {
                category: "Nature",
                firstLetter: "M",
                definition: "Earth's natural satellite visible at night",
                sentence: "The ___ glowed brightly in the night sky"
            },
            pronunciation: "muːn" 
        },
        { 
            word: "ball", 
            hints: {
                category: "Sports",
                firstLetter: "B",
                definition: "Round object used in many games",
                sentence: "The child threw the ___ to her friend"
            },
            pronunciation: "bɔːl" 
        },
        { 
            word: "book", 
            hints: {
                category: "Education",
                firstLetter: "B",
                definition: "Collection of pages with text or pictures",
                sentence: "She read a ___ before bedtime"
            },
            pronunciation: "bʊk" 
        },
        { 
            word: "pen", 
            hints: {
                category: "Education",
                firstLetter: "P",
                definition: "Writing tool that uses ink",
                sentence: "He wrote with a blue ___"
            },
            pronunciation: "pɛn" 
        },
        { 
            word: "hat", 
            hints: {
                category: "Clothing",
                firstLetter: "H",
                definition: "Item worn on the head",
                sentence: "She put on a ___ to protect from the sun"
            },
            pronunciation: "hæt" 
        },
        { 
            word: "cake", 
            hints: {
                category: "Food",
                firstLetter: "C",
                definition: "Sweet baked dessert often for celebrations",
                sentence: "They had birthday ___ with candles"
            },
            pronunciation: "keɪk" 
        },
        { 
            word: "fish", 
            hints: {
                category: "Animals",
                firstLetter: "F",
                definition: "Aquatic animal with fins and gills",
                sentence: "The ___ swam in the clear water"
            },
            pronunciation: "fɪʃ" 
        },
        { 
            word: "tree", 
            hints: {
                category: "Nature",
                firstLetter: "T",
                definition: "Tall plant with a trunk and branches",
                sentence: "Birds built a nest in the ___"
            },
            pronunciation: "triː" 
        },
        { 
            word: "star", 
            hints: {
                category: "Nature",
                firstLetter: "S",
                definition: "Bright point of light in the night sky",
                sentence: "She wished upon a shooting ___"
            },
            pronunciation: "stɑːr" 
        },
        { 
            word: "car", 
            hints: {
                category: "Transportation",
                firstLetter: "C",
                definition: "Four-wheeled motor vehicle",
                sentence: "They drove to school in a red ___"
            },
            pronunciation: "kɑːr" 
        },
        { 
            word: "milk", 
            hints: {
                category: "Food",
                firstLetter: "M",
                definition: "White nutritious liquid from cows",
                sentence: "She poured ___ on her cereal"
            },
            pronunciation: "mɪlk" 
        },
        { 
            word: "bird", 
            hints: {
                category: "Animals",
                firstLetter: "B",
                definition: "Feathered animal that can fly",
                sentence: "The ___ sang from the branch"
            },
            pronunciation: "bɜːrd" 
        }
    ],
    medium: [
        { 
            word: "apple", 
            hints: {
                category: "Food",
                firstLetter: "A",
                definition: "Round red or green fruit with firm flesh",
                sentence: "An ___ a day keeps the doctor away"
            },
            pronunciation: "ˈæpl" 
        },
        { 
            word: "tiger", 
            hints: {
                category: "Animals",
                firstLetter: "T",
                definition: "Large wild cat with orange and black stripes",
                sentence: "The ___ prowled through the jungle"
            },
            pronunciation: "ˈtaɪɡər" 
        },
        { 
            word: "house", 
            hints: {
                category: "Buildings",
                firstLetter: "H",
                definition: "Structure where people live",
                sentence: "They painted their ___ blue"
            },
            pronunciation: "haʊs" 
        },
        { 
            word: "water", 
            hints: {
                category: "Nature",
                firstLetter: "W",
                definition: "Clear liquid essential for life",
                sentence: "She drank a glass of ___ after exercise"
            },
            pronunciation: "ˈwɔːtər" 
        },
        { 
            word: "music", 
            hints: {
                category: "Arts",
                firstLetter: "M",
                definition: "Organized sound that is pleasant to listen to",
                sentence: "They danced to the ___"
            },
            pronunciation: "ˈmjuːzɪk" 
        },
        { 
            word: "pencil", 
            hints: {
                category: "Education",
                firstLetter: "P",
                definition: "Writing tool with graphite lead",
                sentence: "She drew with a ___ and paper"
            },
            pronunciation: "ˈpɛnsl" 
        },
        { 
            word: "flower", 
            hints: {
                category: "Nature",
                firstLetter: "F",
                definition: "Colorful plant bloom with petals",
                sentence: "She picked a ___ from the garden"
            },
            pronunciation: "ˈflaʊər" 
        },
        { 
            word: "rabbit", 
            hints: {
                category: "Animals",
                firstLetter: "R",
                definition: "Small mammal with long ears that hops",
                sentence: "The ___ jumped into its burrow"
            },
            pronunciation: "ˈræbɪt" 
        },
        { 
            word: "school", 
            hints: {
                category: "Education",
                firstLetter: "S",
                definition: "Place where children go to learn",
                sentence: "The children walked to ___ together"
            },
            pronunciation: "skuːl" 
        },
        { 
            word: "planet", 
            hints: {
                category: "Science",
                firstLetter: "P",
                definition: "Large celestial body that orbits a star",
                sentence: "Earth is the third ___ from the sun"
            },
            pronunciation: "ˈplænɪt" 
        },
        { 
            word: "orange", 
            hints: {
                category: "Food",
                firstLetter: "O",
                definition: "Citrus fruit that is also a color",
                sentence: "She peeled an ___ for a snack"
            },
            pronunciation: "ˈɒrɪndʒ" 
        },
        { 
            word: "winter", 
            hints: {
                category: "Seasons",
                firstLetter: "W",
                definition: "Coldest season of the year",
                sentence: "It snows during ___"
            },
            pronunciation: "ˈwɪntər" 
        },
        { 
            word: "summer", 
            hints: {
                category: "Seasons",
                firstLetter: "S",
                definition: "Warmest season of the year",
                sentence: "We go swimming in ___"
            },
            pronunciation: "ˈsʌmər" 
        },
        { 
            word: "monkey", 
            hints: {
                category: "Animals",
                firstLetter: "M",
                definition: "Primate that climbs trees and has a tail",
                sentence: "The ___ swung from branch to branch"
            },
            pronunciation: "ˈmʌŋki" 
        },
        { 
            word: "garden", 
            hints: {
                category: "Nature",
                firstLetter: "G",
                definition: "Area where plants and flowers are grown",
                sentence: "They planted vegetables in their ___"
            },
            pronunciation: "ˈɡɑːrdn" 
        },
        { 
            word: "soccer", 
            hints: {
                category: "Sports",
                firstLetter: "S",
                definition: "Team sport played with a ball and feet",
                sentence: "They played ___ in the park"
            },
            pronunciation: "ˈsɒkər" 
        },
        { 
            word: "pizza", 
            hints: {
                category: "Food",
                firstLetter: "P",
                definition: "Italian dish with dough, sauce and toppings",
                sentence: "We ordered a cheese ___ for dinner"
            },
            pronunciation: "ˈpiːtsə" 
        },
        { 
            word: "jacket", 
            hints: {
                category: "Clothing",
                firstLetter: "J",
                definition: "Outer garment worn for warmth",
                sentence: "Put on your ___ before going outside"
            },
            pronunciation: "ˈdʒækɪt" 
        },
        { 
            word: "window", 
            hints: {
                category: "Buildings",
                firstLetter: "W",
                definition: "Opening in a wall with glass",
                sentence: "Sunlight streamed through the ___"
            },
            pronunciation: "ˈwɪndoʊ" 
        },
        { 
            word: "forest", 
            hints: {
                category: "Nature",
                firstLetter: "F",
                definition: "Large area covered with trees",
                sentence: "They hiked through the ___ trail"
            },
            pronunciation: "ˈfɒrɪst" 
        }
    ],
    hard: [
        { 
            word: "elephant", 
            hints: {
                category: "Animals",
                firstLetter: "E",
                definition: "Largest land mammal with a trunk and tusks",
                sentence: "The ___ sprayed water with its trunk"
            },
            pronunciation: "ˈɛlɪfənt" 
        },
        { 
            word: "computer", 
            hints: {
                category: "Technology",
                firstLetter: "C",
                definition: "Electronic device that processes data",
                sentence: "She typed her homework on the ___"
            },
            pronunciation: "kəmˈpjuːtər" 
        },
        { 
            word: "dinosaur", 
            hints: {
                category: "Animals",
                firstLetter: "D",
                definition: "Extinct reptile from millions of years ago",
                sentence: "The museum had fossils of a ___"
            },
            pronunciation: "ˈdaɪnəsɔːr" 
        },
        { 
            word: "chocolate", 
            hints: {
                category: "Food",
                firstLetter: "C",
                definition: "Sweet food made from cocoa beans",
                sentence: "She enjoyed a piece of dark ___"
            },
            pronunciation: "ˈtʃɒklət" 
        },
        { 
            word: "butterfly", 
            hints: {
                category: "Animals",
                firstLetter: "B",
                definition: "Insect with colorful wings that transforms from a caterpillar",
                sentence: "A ___ landed on the flower"
            },
            pronunciation: "ˈbʌtərflaɪ" 
        },
        { 
            word: "astronaut", 
            hints: {
                category: "Professions",
                firstLetter: "A",
                definition: "Person trained to travel in spacecraft",
                sentence: "The ___ floated in zero gravity"
            },
            pronunciation: "ˈæstrənɔːt" 
        },
        { 
            word: "telephone", 
            hints: {
                category: "Technology",
                firstLetter: "T",
                definition: "Device used to communicate over distances",
                sentence: "She answered the ___ when it rang"
            },
            pronunciation: "ˈtɛlɪfoʊn" 
        },
        { 
            word: "umbrella", 
            hints: {
                category: "Accessories",
                firstLetter: "U",
                definition: "Device that protects from rain or sun",
                sentence: "He opened his ___ when it started raining"
            },
            pronunciation: "ʌmˈbrɛlə" 
        },
        { 
            word: "vegetable", 
            hints: {
                category: "Food",
                firstLetter: "V",
                definition: "Edible plant part often used in cooking",
                sentence: "Carrots are a healthy ___ to eat"
            },
            pronunciation: "ˈvɛdʒtəbl" 
        },
        { 
            word: "crocodile", 
            hints: {
                category: "Animals",
                firstLetter: "C",
                definition: "Large reptile with sharp teeth that lives near water",
                sentence: "The ___ basked on the riverbank"
            },
            pronunciation: "ˈkrɒkədaɪl" 
        },
        { 
            word: "beautiful", 
            hints: {
                category: "Adjectives",
                firstLetter: "B",
                definition: "Pleasing to look at or experience",
                sentence: "The sunset was ___ tonight"
            },
            pronunciation: "ˈbjuːtɪfl" 
        },
        { 
            word: "adventure", 
            hints: {
                category: "Activities",
                firstLetter: "A",
                definition: "Exciting or unusual experience",
                sentence: "Their camping trip was quite an ___"
            },
            pronunciation: "ədˈvɛntʃər" 
        },
        { 
            word: "furniture", 
            hints: {
                category: "Household",
                firstLetter: "F",
                definition: "Movable objects like chairs and tables in a room",
                sentence: "They bought new ___ for their living room"
            },
            pronunciation: "ˈfɜːrnɪtʃər" 
        },
        { 
            word: "dangerous", 
            hints: {
                category: "Adjectives",
                firstLetter: "D",
                definition: "Likely to cause harm or injury",
                sentence: "Swimming during a storm is ___"
            },
            pronunciation: "ˈdeɪndʒərəs" 
        },
        { 
            word: "different", 
            hints: {
                category: "Adjectives",
                firstLetter: "D",
                definition: "Not the same as another or each other",
                sentence: "The twins wore ___ colored shirts"
            },
            pronunciation: "ˈdɪfrənt" 
        },
        { 
            word: "kangaroo", 
            hints: {
                category: "Animals",
                firstLetter: "K",
                definition: "Australian marsupial that hops and has a pouch",
                sentence: "The ___ carried its baby in its pouch"
            },
            pronunciation: "ˌkæŋɡəˈruː" 
        },
        { 
            word: "wonderful", 
            hints: {
                category: "Adjectives",
                firstLetter: "W",
                definition: "Extremely good or pleasant",
                sentence: "We had a ___ time at the party"
            },
            pronunciation: "ˈwʌndərfl" 
        },
        { 
            word: "breakfast", 
            hints: {
                category: "Food",
                firstLetter: "B",
                definition: "First meal of the day",
                sentence: "She had eggs for ___ this morning"
            },
            pronunciation: "ˈbrɛkfəst" 
        },
        { 
            word: "rectangle", 
            hints: {
                category: "Shapes",
                firstLetter: "R",
                definition: "Four-sided shape with opposite sides equal",
                sentence: "The picture frame was a ___"
            },
            pronunciation: "ˈrɛktæŋɡl" 
        },
        { 
            word: "pineapple", 
            hints: {
                category: "Food",
                firstLetter: "P",
                definition: "Tropical fruit with a spiky exterior and sweet interior",
                sentence: "They added ___ to the fruit salad"
            },
            pronunciation: "ˈpaɪnæpl" 
        },
        { 
            word: "telescope", 
            hints: {
                category: "Science",
                firstLetter: "T",
                definition: "Optical instrument for viewing distant objects",
                sentence: "They used a ___ to look at the stars"
            },
            pronunciation: "ˈtɛlɪskoʊp" 
        },
        { 
            word: "character", 
            hints: {
                category: "Literature",
                firstLetter: "C",
                definition: "Person in a story, book, or movie",
                sentence: "The main ___ in the book was a detective"
            },
            pronunciation: "ˈkærəktər" 
        },
        { 
            word: "geography", 
            hints: {
                category: "Education",
                firstLetter: "G",
                definition: "Study of Earth's landscapes, people, and environments",
                sentence: "In ___ class, they learned about continents"
            },
            pronunciation: "dʒiˈɒɡrəfi" 
        },
        { 
            word: "strawberry", 
            hints: {
                category: "Food",
                firstLetter: "S",
                definition: "Red fruit with seeds on its exterior",
                sentence: "She picked fresh ___ from the garden"
            },
            pronunciation: "ˈstrɔːbəri" 
        },
        { 
            word: "helicopter", 
            hints: {
                category: "Transportation",
                firstLetter: "H",
                definition: "Aircraft that can hover and fly in any direction",
                sentence: "The rescue ___ landed on the roof"
            },
            pronunciation: "ˈhɛlɪkɒptər" 
        }
    ]
};

// Game Configuration
const gameConfig = {
    points: {
        easy: 5,
        medium: 10,
        hard: 15
    },
    wordsPerLevel: {
        easy: 5,
        medium: 7,
        hard: 10
    },
    streakThreshold: 3, // consecutive correct answers to get a streak bonus
    streakBonus: 15, // bonus points for maintaining a streak
    adaptiveThreshold: 0.7, // 70% correct to increase difficulty
    maxLives: 3, // maximum number of lives
    timeChallengeBonus: 20, // bonus points for completing time challenges
    
    // Advanced Scoring System
    multipliers: {
        2: 3, // 3 consecutive correct answers = 2x multiplier
        5: 3, // 5 consecutive correct answers = 3x multiplier
        10: 5 // 10 consecutive correct answers = 5x multiplier
    },
    timeBonus: {
        fast: { threshold: 5, points: 15 }, // 15 points if answered within 5 seconds
        medium: { threshold: 10, points: 10 }, // 10 points if answered within 10 seconds
        slow: { threshold: 15, points: 5 } // 5 points if answered within 15 seconds
    },
    penalty: 5, // points deducted for incorrect answers
    maxHighScores: 5 // maximum number of high scores to store
};

// Game State
let gameState = {
    currentDifficulty: null,
    currentLevel: 1,
    maxLevel: 3,
    score: 0,
    wordsCompleted: 0,
    currentHintLevel: 0,
    maxHintLevel: 4,
    hintsUsed: 0,
    lastHintTime: 0,
    hintPenalty: 2, // Points deducted for using hints
    totalWords: 0,
    currentWord: null,
    usedWords: [],
    gameStatus: 'start', // 'start', 'playing', 'finished'
    startTime: null,
    timeLimit: 60, // seconds
    // Adaptive difficulty system
    streak: 0,
    maxStreak: 0,
    livesRemaining: gameConfig.maxLives,
    performanceRatio: 0,
    timeChallenge: false,
    timeChallengeTarget: 0,
    adaptiveDifficultyEnabled: true,
    // Advanced scoring system
    currentMultiplier: 1,
    wordStartTime: null,
    correctAnswers: 0,
    incorrectAnswers: 0,
    timeBonus: 0,
    penalties: 0,
    highScores: []
};

// DOM Elements
const difficultyButtons = document.querySelectorAll('.difficulty-btn');
const gameContainer = document.getElementById('game-container');
const wordDisplay = document.getElementById('word-display');
const categoryDisplay = document.getElementById('category');
const pronunciationDisplay = document.getElementById('pronunciation');
const inputField = document.getElementById('spelling-input');
const submitButton = document.getElementById('submit-btn');
const feedbackMessage = document.getElementById('feedback');
const scoreValue = document.getElementById('score-value');
const progressBar = document.getElementById('progress-bar');
const progressValue = document.getElementById('progress-value');
const timerDisplay = document.getElementById('timer-value');
const statsContainer = document.getElementById('game-stats');
const wordsList = document.getElementById('words-list');
const gameInfoSection = document.getElementById('game-info');
const startButton = document.getElementById('start-game');
const howToPlayButton = document.getElementById('how-to-play-btn');
const modal = document.getElementById('how-to-play-modal');
const closeModalButton = document.getElementById('close-modal');
const hearWordButton = document.getElementById('hear-word-btn');
const ttsErrorMessage = document.getElementById('tts-error');
const streakValue = document.getElementById('streak-value');
const streakStars = document.getElementById('streak-stars');
const livesValue = document.getElementById('lives-value');
const livesDisplay = document.getElementById('lives-display');
const challengeContainer = document.getElementById('challenge-container');
const challengeText = document.getElementById('challenge-text');
// Advanced scoring system elements
const multiplierValue = document.getElementById('multiplier-value');
const highScoresList = document.getElementById('high-scores-list');
const bestScore = document.getElementById('best-score');
// Hint system elements
const hintBtn = document.getElementById('hint-btn');
const currentHint = document.getElementById('current-hint');
const hintLevelValue = document.getElementById('hint-level-value');
const hintDisplay = document.getElementById('hint-display');

// Text-to-Speech Support
let speechSynthesisSupported = 'speechSynthesis' in window;

// Text-to-Speech Function
function speakWord(word) {
    if (!speechSynthesisSupported) {
        ttsErrorMessage.hidden = false;
        setTimeout(() => {
            ttsErrorMessage.hidden = true;
        }, 3000);
        return;
    }
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.rate = 0.8; // Slightly slower for better clarity
    utterance.pitch = 1;
    
    // Error handling
    utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        ttsErrorMessage.hidden = false;
        setTimeout(() => {
            ttsErrorMessage.hidden = true;
        }, 3000);
    };
    
    window.speechSynthesis.speak(utterance);
}

// Advanced Scoring System Functions
function updateMultiplier() {
    // Update multiplier based on streak
    if (gameState.streak >= 10) {
        gameState.currentMultiplier = 5;
    } else if (gameState.streak >= 5) {
        gameState.currentMultiplier = 3;
    } else if (gameState.streak >= 3) {
        gameState.currentMultiplier = 2;
    } else {
        gameState.currentMultiplier = 1;
    }
    
    // Update UI
    multiplierValue.textContent = `x${gameState.currentMultiplier}`;
    
    // Add animation effect
    multiplierValue.classList.add('highlight');
    setTimeout(() => {
        multiplierValue.classList.remove('highlight');
    }, 500);
}

function calculateTimeBonus() {
    if (!gameState.wordStartTime) return 0;
    
    const responseTime = (Date.now() - gameState.wordStartTime) / 1000; // in seconds
    let bonus = 0;
    
    if (responseTime <= gameConfig.timeBonus.fast.threshold) {
        bonus = gameConfig.timeBonus.fast.points;
    } else if (responseTime <= gameConfig.timeBonus.medium.threshold) {
        bonus = gameConfig.timeBonus.medium.points;
    } else if (responseTime <= gameConfig.timeBonus.slow.threshold) {
        bonus = gameConfig.timeBonus.slow.points;
    }
    
    return bonus;
}

function applyPenalty() {
    const penalty = gameConfig.penalty;
    gameState.score = Math.max(0, gameState.score - penalty); // Prevent negative score
    gameState.penalties += penalty;
    
    // Update UI
    scoreValue.textContent = gameState.score;
    scoreValue.classList.add('penalty');
    setTimeout(() => {
        scoreValue.classList.remove('penalty');
    }, 500);
    
    return penalty;
}

function saveHighScore() {
    // Create score object
    const newScore = {
        score: gameState.score,
        difficulty: gameState.currentDifficulty,
        date: new Date().toLocaleDateString(),
        wordsCompleted: gameState.wordsCompleted
    };
    
    // Load existing high scores
    let highScores = JSON.parse(localStorage.getItem('spellingBeeHighScores')) || [];
    
    // Add new score
    highScores.push(newScore);
    
    // Sort by score (highest first)
    highScores.sort((a, b) => b.score - a.score);
    
    // Keep only top scores
    highScores = highScores.slice(0, gameConfig.maxHighScores);
    
    // Save back to localStorage
    localStorage.setItem('spellingBeeHighScores', JSON.stringify(highScores));
    
    // Update game state
    gameState.highScores = highScores;
    
    // Update UI
    updateHighScoresList();
    
    // Update best score
    if (highScores.length > 0) {
        bestScore.textContent = highScores[0].score;
    }
}

function updateHighScoresList() {
    // Clear current list
    highScoresList.innerHTML = '';
    
    // If no scores, show message
    if (gameState.highScores.length === 0) {
        const noScores = document.createElement('li');
        noScores.className = 'no-scores';
        noScores.textContent = 'No scores yet';
        highScoresList.appendChild(noScores);
        return;
    }
    
    // Add each high score
    gameState.highScores.forEach((score, index) => {
        const li = document.createElement('li');
        li.className = 'high-score-item';
        li.innerHTML = `
            <span class="rank">#${index + 1}</span>
            <span class="score">${score.score}</span>
            <span class="details">${score.difficulty} - ${score.date}</span>
        `;
        highScoresList.appendChild(li);
    });
}

// Hint System Functions
function getHint() {
    if (!gameState.currentWord || gameState.currentHintLevel >= gameState.maxHintLevel) {
        return;
    }
    
    gameState.currentHintLevel++;
    gameState.hintsUsed++;
    
    // Apply hint penalty if not the first hint
    if (gameState.currentHintLevel > 1) {
        gameState.score = Math.max(0, gameState.score - gameState.hintPenalty);
        scoreValue.textContent = gameState.score;
        
        // Visual feedback for penalty
        scoreValue.classList.add('penalty');
        setTimeout(() => {
            scoreValue.classList.remove('penalty');
        }, 1000);
    }
    
    updateHintDisplay();
    
    // Record time of hint usage for adaptive timing
    gameState.lastHintTime = Date.now();
    
    // Update hint level display
    hintLevelValue.textContent = gameState.currentHintLevel;
}

function updateHintDisplay() {
    const hints = gameState.currentWord.hints;
    let hintText = "";
    
    // Contextual hint generation based on difficulty and hint level
    switch(gameState.currentHintLevel) {
        case 1:
            hintText = `Category: ${hints.category}`;
            break;
        case 2:
            // More detailed first letter hint based on difficulty
            if (gameState.currentDifficulty === 'easy') {
                hintText = `Starts with: ${hints.firstLetter}`;
            } else if (gameState.currentDifficulty === 'medium') {
                hintText = `First letter: ${hints.firstLetter}, Word has ${gameState.currentWord.word.length} letters`;
            } else {
                hintText = `First letter: ${hints.firstLetter}, Word has ${gameState.currentWord.word.length} letters and ${countSyllables(gameState.currentWord.word)} syllable(s)`;
            }
            break;
        case 3:
            hintText = `Definition: ${hints.definition}`;
            break;
        case 4:
            hintText = `Sentence: ${hints.sentence}`;
            break;
        default:
            hintText = "No more hints available";
    }
    
    currentHint.textContent = hintText;
    
    // Visual feedback for new hint
    (document.getElementById('hint')).classList.add('hint-highlight');
    setTimeout(() => {
        (document.getElementById('hint')).classList.remove('hint-highlight');
    }, 1000);
}

// Helper function to estimate syllable count
function countSyllables(word) {
    word = word.toLowerCase();
    if (word.length <= 3) return 1;
    
    // Count vowel groups as syllables
    return word.replace(/(?:[^laeiouy]|ed|[^laeiouy]e)$/, '')
        .replace(/^y/, '')
        .match(/[aeiouy]{1,2}/g)?.length || 1;
}

// Smart word selection algorithm
function smartWordSelection() {
    // Get all words for the current difficulty
    let allWords = [...wordDatabase[gameState.currentDifficulty]];
    
    // Shuffle the words first for randomness
    shuffleArray(allWords);
    
    // If this is the first game or player is doing well, just use shuffled words
    if (!gameState.previousPerformance || gameState.previousPerformance > 0.7) {
        gameState.words = allWords;
        return;
    }
    
    // For struggling players, prioritize words with more complete hints
    const prioritizedWords = allWords.filter(word => {
        // Check if the word has complete hints
        return word.hints && 
               word.hints.category && 
               word.hints.firstLetter && 
               word.hints.definition && 
               word.hints.sentence;
    });
    
    // If player used many hints before, prioritize shorter words
    if (gameState.hintsUsed > 5) {
        prioritizedWords.sort((a, b) => a.word.length - b.word.length);
    }
    
    // If we have enough prioritized words, use them
    if (prioritizedWords.length >= gameConfig.wordsPerLevel[gameState.currentDifficulty]) {
        gameState.words = prioritizedWords;
    } else {
        // Otherwise use all available words
        gameState.words = allWords;
    }
}

// Initialize Game
function initGame() {
    // Hide game container initially
    gameContainer.style.display = 'none';
    gameInfoSection.style.display = 'none';
    statsContainer.style.display = 'none';
    
    // Check for speech synthesis support
    if (!speechSynthesisSupported) {
        hearWordButton.classList.add('disabled');
        hearWordButton.setAttribute('title', 'Speech synthesis not supported in your browser');
    }
    
    // Initialize lives display
    updateLivesDisplay();
    
    // Load high scores
    gameState.highScores = JSON.parse(localStorage.getItem('spellingBeeHighScores')) || [];
    updateHighScoresList();
    
    // Update best score
    if (gameState.highScores.length > 0) {
        bestScore.textContent = gameState.highScores[0].score;
    }
    
    // Set up event listeners
    difficultyButtons.forEach(button => {
        button.addEventListener('click', () => {
            selectDifficulty(button.dataset.difficulty);
        });
    });
    
    submitButton.addEventListener('click', checkAnswer);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
    
    startButton.addEventListener('click', startGame);
    
    // Add hear word button event listener
    hearWordButton.addEventListener('click', () => {
        if (gameState.gameStatus === 'playing' && gameState.currentWord) {
            speakWord(gameState.currentWord.word);
        }
    });
    
    // Add hint button event listener
    hintBtn.addEventListener('click', getHint);
    
    howToPlayButton.addEventListener('click', () => {
        modal.style.display = 'flex';
    });
    
    closeModalButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Add toggle for adaptive difficulty
    const adaptiveToggle = document.createElement('button');
    adaptiveToggle.id = 'adaptive-toggle';
    adaptiveToggle.className = 'adaptive-toggle';
    adaptiveToggle.textContent = 'Adaptive: ON';
    adaptiveToggle.addEventListener('click', () => {
        gameState.adaptiveDifficultyEnabled = !gameState.adaptiveDifficultyEnabled;
        adaptiveToggle.textContent = gameState.adaptiveDifficultyEnabled ? 'Adaptive: ON' : 'Adaptive: OFF';
    });
    document.querySelector('.nav-buttons').appendChild(adaptiveToggle);
}

// Select Difficulty
function selectDifficulty(difficulty) {
    gameState.currentDifficulty = difficulty;
    gameState.totalWords = gameConfig.wordsPerLevel[difficulty];
    
    // Highlight selected difficulty
    difficultyButtons.forEach(button => {
        if (button.dataset.difficulty === difficulty) {
            button.classList.add('selected');
        } else {
            button.classList.remove('selected');
        }
    });
    
    // Show start button
    startButton.style.display = 'block';
    feedbackMessage.textContent = `Selected ${difficulty} difficulty. Press Start to begin!`;
    feedbackMessage.className = 'feedback';
}

// Start Game
function startGame() {
    if (!gameState.currentDifficulty) {
        feedbackMessage.textContent = 'Please select a difficulty level first!';
        feedbackMessage.className = 'feedback error';
        return;
    }
    
    // Reset game state
    gameState.score = 0;
    gameState.wordsCompleted = 0;
    gameState.usedWords = [];
    gameState.gameStatus = 'playing';
    gameState.startTime = new Date();
    gameState.streak = 0;
    gameState.maxStreak = 0;
    gameState.livesRemaining = gameConfig.maxLives;
    gameState.performanceRatio = 0;
    gameState.timeChallenge = false;
    gameState.incorrectAttempts = 0;
    
    // Reset hint system
    gameState.currentHintLevel = 0;
    gameState.hintsUsed = 0;
    gameState.lastHintTime = 0;
    
    // Advanced scoring system
    gameState.currentMultiplier = 1;
    gameState.correctAnswers = 0;
    gameState.incorrectAnswers = 0;
    gameState.timeBonus = 0;
    gameState.penalties = 0;
    gameState.wordStartTime = null;
    
    // Update multiplier display
    multiplierValue.textContent = `x${gameState.currentMultiplier}`;
    
    // Update UI
    scoreValue.textContent = gameState.score;
    progressValue.textContent = `${gameState.wordsCompleted}/${gameState.totalWords}`;
    progressBar.style.width = '0%';
    updateStreakDisplay();
    updateLivesDisplay();
    challengeText.textContent = 'None active';
    hintLevelValue.textContent = gameState.currentHintLevel;
    currentHint.textContent = "Click the hint button for help";
    
    // Show game elements
    gameContainer.style.display = 'block';
    gameInfoSection.style.display = 'flex';
    statsContainer.style.display = 'block';
    startButton.style.display = 'none';
    
    // Clear previous words list
    wordsList.innerHTML = '';
    
    // Get first word
    getNextWord();
    
    // Start timer
    startTimer();
}

// Get Next Word
function getNextWord() {
    const availableWords = wordDatabase[gameState.currentDifficulty].filter(
        word => !gameState.usedWords.includes(word.word)
    );
    
    if (availableWords.length === 0 || gameState.wordsCompleted >= gameState.totalWords) {
        endGame();
        return;
    }
    
    // Randomly select a word
    const randomIndex = Math.floor(Math.random() * availableWords.length);
    gameState.currentWord = availableWords[randomIndex];
    
    // Reset word start time for time bonus calculation
    gameState.wordStartTime = Date.now();
    
    // Update display
    wordDisplay.textContent = '?????';
    (document.getElementById('hint')).textContent = gameState.currentWord.hint;
    categoryDisplay.textContent = gameState.currentWord.category;
    pronunciationDisplay.textContent = gameState.currentWord.pronunciation;
    
    // Clear input
    inputField.value = '';
    inputField.focus();
    
    // Reset hint level for new word
    gameState.currentHintLevel = 0;
    hintLevelValue.textContent = gameState.currentHintLevel;
    currentHint.textContent = "Click the hint button for help";
    
    // Implement adaptive hint timing - if user has been struggling
    if (gameState.incorrectAttempts > 2 && gameState.currentDifficulty !== 'easy') {
        // Automatically suggest using a hint
        currentHint.textContent = "Struggling? Try using a hint!";
        (document.getElementById('hint')).classList.add('hint-highlight');
        setTimeout(() => {
            (document.getElementById('hint')).classList.remove('hint-highlight');
        }, 1000);
    }
}

// Update Lives Display
function updateLivesDisplay() {
    livesValue.textContent = gameState.livesRemaining;
    
    // Clear existing hearts
    while (livesDisplay.firstChild) {
        livesDisplay.removeChild(livesDisplay.firstChild);
    }
    
    // Add heart icons
    for (let i = 0; i < gameState.livesRemaining; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        livesDisplay.appendChild(heart);
    }
}

// Update Streak Display
function updateStreakDisplay() {
    streakValue.textContent = gameState.streak;
    
    // Clear existing stars
    while (streakStars.firstChild) {
        streakStars.removeChild(streakStars.firstChild);
    }
    
    // Add star icons for each streak threshold reached
    const starsToShow = Math.min(Math.floor(gameState.streak / gameConfig.streakThreshold), 5);
    for (let i = 0; i < starsToShow; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.innerHTML = '⭐';
        streakStars.appendChild(star);
    }
}

// Start Time Challenge
function startTimeChallenge() {
    if (gameState.gameStatus !== 'playing') return;
    
    gameState.timeChallenge = true;
    gameState.timeChallengeTarget = Math.max(5, Math.floor(gameState.timeRemaining / 3));
    
    challengeContainer.classList.add('time-challenge');
    challengeText.textContent = `Answer in ${gameState.timeChallengeTarget}s for bonus!`;
    
    setTimeout(() => {
        if (gameState.timeChallenge) {
            gameState.timeChallenge = false;
            challengeContainer.classList.remove('time-challenge');
            challengeText.textContent = 'Challenge failed';
            
            setTimeout(() => {
                if (gameState.gameStatus === 'playing') {
                    challengeText.textContent = 'None active';
                }
            }, 2000);
        }
    }, gameState.timeChallengeTarget * 1000);
}

// Adjust Difficulty Based on Performance
function adjustDifficulty() {
    if (!gameState.adaptiveDifficultyEnabled) return;
    
    // Calculate performance ratio (correct answers / total answers)
    const totalAnswers = gameState.wordsCompleted + gameState.incorrectAttempts;
    if (totalAnswers < 3) return; // Need at least 3 answers to adjust
    
    gameState.performanceRatio = gameState.wordsCompleted / totalAnswers;
    
    // Adjust difficulty based on performance
    if (gameState.performanceRatio > gameConfig.adaptiveThreshold) {
        // Player is doing well, increase difficulty
        if (gameState.currentDifficulty === 'easy') {
            gameState.currentDifficulty = 'medium';
            feedbackMessage.textContent = 'Difficulty increased to Medium!';
            feedbackMessage.className = 'feedback adaptive';
        } else if (gameState.currentDifficulty === 'medium') {
            gameState.currentDifficulty = 'hard';
            feedbackMessage.textContent = 'Difficulty increased to Hard!';
            feedbackMessage.className = 'feedback adaptive';
        }
    } else if (gameState.performanceRatio < 0.3) {
        // Player is struggling, decrease difficulty
        if (gameState.currentDifficulty === 'hard') {
            gameState.currentDifficulty = 'medium';
            feedbackMessage.textContent = 'Difficulty decreased to Medium';
            feedbackMessage.className = 'feedback adaptive';
        } else if (gameState.currentDifficulty === 'medium') {
            gameState.currentDifficulty = 'easy';
            feedbackMessage.textContent = 'Difficulty decreased to Easy';
            feedbackMessage.className = 'feedback adaptive';
        }
    }
    
    // Randomly start a time challenge (20% chance)
    if (Math.random() < 0.2 && !gameState.timeChallenge) {
        startTimeChallenge();
    }
}

// Check Answer
function checkAnswer() {
    if (gameState.gameStatus !== 'playing') return;
    
    const userAnswer = inputField.value.trim().toLowerCase();
    const correctAnswer = gameState.currentWord.word.toLowerCase();
    
    // Record word start time for time bonus calculation
    if (!gameState.wordStartTime) {
        gameState.wordStartTime = Date.now();
    }
    
    if (userAnswer === correctAnswer) {
        // Correct answer
        let points = gameConfig.points[gameState.currentDifficulty];
        
        // Apply streak bonus and update multiplier
        gameState.streak++;
        gameState.correctAnswers++;
        if (gameState.streak > gameState.maxStreak) {
            gameState.maxStreak = gameState.streak;
        }
        updateMultiplier();
        
        // Apply multiplier to base points
        points = points * gameState.currentMultiplier;
        
        // Apply streak bonus
        if (gameState.streak >= gameConfig.streakThreshold) {
            points += gameConfig.streakBonus;
            feedbackMessage.textContent = `Correct! +${points} points (includes streak bonus!)`;
        } else {
            feedbackMessage.textContent = `Correct! +${points} points`;
        }
        
        // Calculate and add time bonus
        const timeBonus = calculateTimeBonus();
        if (timeBonus > 0) {
            points += timeBonus;
            gameState.timeBonus += timeBonus;
            feedbackMessage.textContent += ` (+${timeBonus} time bonus!)`;
        }
        
        // Apply time challenge bonus if active
        if (gameState.timeChallenge) {
            points += gameConfig.timeChallengeBonus;
            feedbackMessage.textContent = `Correct! +${points} points (includes time bonus!)`;
            gameState.timeChallenge = false;
            challengeContainer.classList.remove('time-challenge');
            challengeText.textContent = 'Challenge completed!';
        }
        
        gameState.score += points;
        gameState.wordsCompleted++;
        gameState.usedWords.push(gameState.currentWord.word);
        
        // Update UI with animation
        scoreValue.textContent = gameState.score;
        scoreValue.classList.add('highlight');
        setTimeout(() => {
            scoreValue.classList.remove('highlight');
        }, 500);
        progressValue.textContent = `${gameState.wordsCompleted}/${gameState.totalWords}`;
        progressBar.style.width = `${(gameState.wordsCompleted / gameState.totalWords) * 100}%`;
        
        // Update streak display
        updateStreakDisplay();
        
        // Add to completed words list
        const listItem = document.createElement('li');
        listItem.innerHTML = `<span>${gameState.currentWord.word}</span> - ${gameState.currentWord.category}`;
        wordsList.appendChild(listItem);
        
        // Adjust difficulty based on performance
        adjustDifficulty();
        
        // Reset word start time for next word
        gameState.wordStartTime = null;
        
        // Get next word or end game
        setTimeout(() => {
            if (gameState.wordsCompleted >= gameState.totalWords) {
                saveHighScore(); // Save score before ending
                endGame();
            } else {
                getNextWord();
            }
        }, 1500);
    } else {
        // Wrong answer
        gameState.streak = 0; // Reset streak
        gameState.incorrectAnswers++;
        updateStreakDisplay();
        updateMultiplier();
        
        // Apply penalty
        const penalty = applyPenalty();
        
        // Reduce lives
        gameState.livesRemaining--;
        updateLivesDisplay();
        
        if (gameState.livesRemaining <= 0) {
            feedbackMessage.textContent = 'Game Over! Out of lives.';
            feedbackMessage.className = 'feedback error';
            setTimeout(() => {
                saveHighScore(); // Save score before ending
                endGame();
            }, 1000);
        } else {
            feedbackMessage.textContent = `Incorrect! -${penalty} points. ${gameState.livesRemaining} lives remaining.`;
            feedbackMessage.className = 'feedback error';
            inputField.value = '';
            inputField.focus();
            
            // Track incorrect attempt for adaptive difficulty
            gameState.incorrectAttempts = (gameState.incorrectAttempts || 0) + 1;
            
            // Adjust difficulty based on performance
            adjustDifficulty();
            
            // Reset word start time and hint system for next word
        gameState.wordStartTime = Date.now();
        
        // If user has made multiple incorrect attempts, suggest a hint
        if (gameState.incorrectAttempts >= 2 && gameState.currentHintLevel === 0) {
            currentHint.textContent = "Struggling? Try using a hint!";
            (document.getElementById('hint')).classList.add('hint-highlight');
            setTimeout(() => {
                (document.getElementById('hint')).classList.remove('hint-highlight');
            }, 1000);
        }
        }
    }
}

// Start Timer
function startTimer() {
    const timerInterval = setInterval(() => {
        if (gameState.gameStatus !== 'playing') {
            clearInterval(timerInterval);
            return;
        }
        
        const currentTime = new Date();
        const elapsedSeconds = Math.floor((currentTime - gameState.startTime) / 1000);
        const remainingSeconds = Math.max(0, gameState.timeLimit - elapsedSeconds);
        
        timerDisplay.textContent = remainingSeconds;
        
        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            endGame();
        }
    }, 1000);
}

// End Game
function endGame() {
    gameState.gameStatus = 'finished';
    
    // Show final score
    wordDisplay.textContent = 'Game Over!';
    (document.getElementById('hint')).textContent = '';
    categoryDisplay.textContent = '';
    pronunciationDisplay.textContent = '';
    
    // Calculate accuracy and other stats
    const totalAttempts = gameState.wordsCompleted + gameState.incorrectAttempts;
    const accuracy = totalAttempts > 0 ? Math.round((gameState.wordsCompleted / totalAttempts) * 100) : 0;
    gameState.maxStreak = Math.max(gameState.maxStreak, gameState.streak);
    const totalTime = Math.floor((Date.now() - gameState.startTime) / 1000);
    
    feedbackMessage.textContent = `Game Over! Final Score: ${gameState.score}`;
    feedbackMessage.className = 'feedback';
    
    // Add additional stats to the feedback
    const statsHTML = `
        <div class="end-game-stats">
            <p>Accuracy: ${accuracy}%</p>
            <p>Max Streak: ${gameState.maxStreak}</p>
            <p>Final Difficulty: ${gameState.currentDifficulty.charAt(0).toUpperCase() + gameState.currentDifficulty.slice(1)}</p>
            <p>Lives Remaining: ${gameState.livesRemaining}</p>
            <p>Time Played: ${totalTime} seconds</p>
            
            <h3>Advanced Scoring Breakdown:</h3>
            <p>Highest Multiplier: <span>x${Math.max(1, gameState.currentMultiplier)}</span></p>
            <p>Time Bonuses Earned: <span>${gameState.timeBonus} points</span></p>
            <p>Penalties: <span>${gameState.penalties} points</span></p>
            <p>Correct Answers: <span>${gameState.correctAnswers}</span></p>
            <p>Incorrect Answers: <span>${gameState.incorrectAnswers}</span></p>
            <p>Hints Used: <span>${gameState.hintsUsed || 0}</span></p>
        </div>
    `;
    wordsList.insertAdjacentHTML('afterbegin', statsHTML);
    
    // Disable input
    inputField.disabled = true;
    submitButton.disabled = true;
    
    // Show restart option
    setTimeout(() => {
        startButton.textContent = 'Play Again';
        startButton.style.display = 'block';
        inputField.disabled = false;
        submitButton.disabled = false;
    }, 2000);
}

// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initGame();
    initEnhancedFeatures();
});

// User Profile and Accessibility Features
function initEnhancedFeatures() {
    // DOM Elements
    const profileBtn = document.getElementById('profile-btn');
    const profileModal = document.getElementById('profile-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const highContrastBtn = document.getElementById('high-contrast-btn');
    const fontSizeBtn = document.getElementById('font-size-btn');
    const fontSizePanel = document.getElementById('font-size-panel');
    const decreaseFontBtn = document.getElementById('decrease-font-btn');
    const increaseFontBtn = document.getElementById('increase-font-btn');
    const resetFontBtn = document.getElementById('reset-font-btn');
    const currentFontSizeDisplay = document.getElementById('current-font-size');
    
    // Add event listeners for buttons
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            if (profileModal) {
                updateProfileDisplay();
                profileModal.style.display = 'flex';
            }
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (profileModal) {
                profileModal.style.display = 'none';
            }
        });
    }
    
    // High Contrast Mode Toggle
    if (highContrastBtn) {
        highContrastBtn.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
            localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
        });
        
        // Check saved preference
        if (localStorage.getItem('highContrast') === 'true') {
            document.body.classList.add('high-contrast');
        }
    }
    
    // Font Size Adjustment
    let currentFontSize = parseInt(localStorage.getItem('fontSize')) || 100;
    
    function updateFontSize() {
        document.documentElement.style.fontSize = `${currentFontSize}%`;
        if (currentFontSizeDisplay) {
            currentFontSizeDisplay.textContent = `${currentFontSize}%`;
        }
        localStorage.setItem('fontSize', currentFontSize);
    }
    
    // Initialize font size
    updateFontSize();
    
    if (fontSizeBtn) {
        fontSizeBtn.addEventListener('click', () => {
            if (fontSizePanel) {
                fontSizePanel.style.display = fontSizePanel.style.display === 'block' ? 'none' : 'block';
            }
        });
    }
    
    if (increaseFontBtn) {
        increaseFontBtn.addEventListener('click', () => {
            if (currentFontSize < 150) {
                currentFontSize += 10;
                updateFontSize();
            }
        });
    }
    
    if (decreaseFontBtn) {
        decreaseFontBtn.addEventListener('click', () => {
            if (currentFontSize > 70) {
                currentFontSize -= 10;
                updateFontSize();
            }
        });
    }
    
    if (resetFontBtn) {
        resetFontBtn.addEventListener('click', () => {
            currentFontSize = 100;
            updateFontSize();
        });
    }
    
    // Study Mode
    const studyModeBtn = document.getElementById('study-mode-btn');
    if (studyModeBtn) {
        studyModeBtn.addEventListener('click', () => {
            // Set difficulty to easy and focus on problem words
            selectDifficulty('easy');
            // Close the profile modal
            if (profileModal) {
                profileModal.style.display = 'none';
            }
            // Start a new game with study mode active
            gameState.studyMode = true;
            startGame();
        });
    }
    
    // User Profile Data
    let userProfile = loadUserProfile();
    
    // Initialize User Profile
    function loadUserProfile() {
        const savedProfile = localStorage.getItem('spellingBeeProfile');
        return savedProfile ? JSON.parse(savedProfile) : {
            name: 'Player',
            gamesPlayed: 0,
            wordsSpelled: 0,
            highScore: 0,
            accuracy: 0,
            longestStreak: 0,
            hintsUsed: 0,
            achievements: {
                firstVictory: false,
                streakMaster: false,
                perfectGame: false,
                hardModeChampion: false
            }
        };
    }
    
    function saveUserProfile() {
        localStorage.setItem('spellingBeeProfile', JSON.stringify(userProfile));
    }
    
    function updateProfileDisplay() {
        if (!profileModal) return;
        
        document.getElementById('profile-name').textContent = userProfile.name;
        document.getElementById('stat-games-played').textContent = userProfile.gamesPlayed;
        document.getElementById('stat-words-spelled').textContent = userProfile.wordsSpelled;
        document.getElementById('stat-high-score').textContent = userProfile.highScore;
        document.getElementById('stat-accuracy').textContent = userProfile.accuracy + '%';
        document.getElementById('stat-longest-streak').textContent = userProfile.longestStreak;
        document.getElementById('stat-hints-used').textContent = userProfile.hintsUsed;
        
        // Update achievements
        const achievementElements = document.querySelectorAll('.achievement');
        if (userProfile.achievements.firstVictory) {
            achievementElements[0].classList.remove('locked');
        }
        if (userProfile.achievements.streakMaster) {
            achievementElements[1].classList.remove('locked');
        }
        if (userProfile.achievements.perfectGame) {
            achievementElements[2].classList.remove('locked');
        }
        if (userProfile.achievements.hardModeChampion) {
            achievementElements[3].classList.remove('locked');
        }
    }
    
    // Update profile after game ends
    const originalEndGame = window.endGame;
    window.endGame = function() {
        originalEndGame.apply(this, arguments);
        
        // Update profile stats
        userProfile.gamesPlayed++;
        userProfile.wordsSpelled += gameState.wordsCompleted;
        userProfile.highScore = Math.max(userProfile.highScore, gameState.score);
        userProfile.accuracy = Math.round((gameState.correctAnswers / (gameState.correctAnswers + gameState.incorrectAnswers)) * 100) || 0;
        userProfile.longestStreak = Math.max(userProfile.longestStreak, gameState.maxStreak);
        userProfile.hintsUsed += gameState.hintsUsed || 0;
        
        // Check achievements
        if (gameState.score > 0) {
            userProfile.achievements.firstVictory = true;
        }
        if (gameState.maxStreak >= 5) {
            userProfile.achievements.streakMaster = true;
        }
        if (gameState.incorrectAnswers === 0 && gameState.wordsCompleted > 5) {
            userProfile.achievements.perfectGame = true;
        }
        if (gameState.currentDifficulty === 'hard' && gameState.score > 100) {
            userProfile.achievements.hardModeChampion = true;
        }
        
        saveUserProfile();
    };
    
    // Event Listeners
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            updateProfileDisplay();
            profileModal.style.display = 'block';
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            profileModal.style.display = 'none';
        });
    }
    
    // High Contrast Mode
    if (highContrastBtn) {
        highContrastBtn.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
            localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
        });
        
        // Load saved preference
        if (localStorage.getItem('highContrast') === 'true') {
            document.body.classList.add('high-contrast');
        }
    }
    
    // Font Size Adjustment
    let currentFontSize = 100;
    
    if (fontSizeBtn) {
        fontSizeBtn.addEventListener('click', () => {
            fontSizePanel.classList.toggle('active');
        });
    }
    
    if (decreaseFontBtn) {
        decreaseFontBtn.addEventListener('click', () => {
            if (currentFontSize > 70) {
                currentFontSize -= 10;
                updateFontSize();
            }
        });
    }
    
    if (increaseFontBtn) {
        increaseFontBtn.addEventListener('click', () => {
            if (currentFontSize < 150) {
                currentFontSize += 10;
                updateFontSize();
            }
        });
    }
    
    if (resetFontBtn) {
        resetFontBtn.addEventListener('click', () => {
            currentFontSize = 100;
            updateFontSize();
        });
    }
    
    function updateFontSize() {
        document.body.style.fontSize = `${currentFontSize}%`;
        if (currentFontSizeDisplay) {
            currentFontSizeDisplay.textContent = `${currentFontSize}%`;
        }
        localStorage.setItem('fontSize', currentFontSize);
    }
    
    // Load saved font size
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        currentFontSize = parseInt(savedFontSize);
        updateFontSize();
    }
    
    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        // Escape key closes modals
        if (e.key === 'Escape') {
            if (profileModal && profileModal.style.display === 'block') {
                profileModal.style.display = 'none';
            }
            if (fontSizePanel && fontSizePanel.classList.contains('active')) {
                fontSizePanel.classList.remove('active');
            }
        }
        
        // Tab key navigation enhancement
        if (e.key === 'Tab') {
            // Add focus styles to the focused element
            setTimeout(() => {
                const focusedElement = document.activeElement;
                if (focusedElement && focusedElement.tagName !== 'BODY') {
                    focusedElement.classList.add('keyboard-focus');
                }
            }, 10);
        }
    });
    
    // Remove focus styles when using mouse
    document.addEventListener('mousedown', () => {
        const focusedElement = document.querySelector('.keyboard-focus');
        if (focusedElement) {
            focusedElement.classList.remove('keyboard-focus');
        }
    });
    
    // Study Mode
    const studyModeBtn = document.getElementById('study-mode-btn');
    if (studyModeBtn) {
        studyModeBtn.addEventListener('click', () => {
            // Close profile modal
            profileModal.style.display = 'none';
            
            // Start game in study mode
            gameState.studyMode = true;
            gameState.currentDifficulty = 'easy'; // Start with easy words
            startGame();
            
            // Focus on weak areas based on past performance
            // This is a simplified implementation
            alert('Study mode activated! Focus on improving your spelling skills.');
        });
    }
}