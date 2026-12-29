export function getGames() {
    return new Promise(resolve => {
        resolve([
            {
                id: 1,
                name: 'Sumly',
                description: 'Sumly is a minimalist 5×5 grid math puzzle mobile game built with React Native and Expo, featuring 3 game modes and a global Firebase leaderboard.',
                // url: `${import.meta.env.BASE_URL}games/sumly`,
                icon: new URL('../images/games/sumly.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.sumly'
            },{
                id: 2,
                name: 'Gridzo',
                description: 'Gridzo is a minimalist spatial logic puzzle game. The goal is simple yet deeply engaging: illuminate and fill 100% of the available grid tiles using a single continuous line without lifting your finger or crossing your own path.',
                // url: `${import.meta.env.BASE_URL}games/gridzo`,
                icon: new URL('../images/games/gridzo.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.grizdo'
            },{
                id: 3,
                name: 'Dragon Math Battle',
                description: 'Learn arithmetic in a fun way by beating the enemy dragon.',
                url: `${import.meta.env.BASE_URL}games/dragonmathbattle`,
                icon: new URL('../images/games/dragonmathbattle.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.dragonmathbattle'
            },{
                id: 4,
                name: 'Up',
                description: 'Help the ball to up as high as possible and avoid the obstacles.',
                url: `${import.meta.env.BASE_URL}games/up`,
                icon: new URL('../images/games/up.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.up',
            },{
                id: 5,
                name: 'Hangman',
                description: 'The classic hangman game.',
                url: `${import.meta.env.BASE_URL}games/hangman`,
                icon: new URL('../images/games/hangman.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.hangman'
            },{
                id: 6,
                name: 'Block Stack 2D',
                description: 'Build a stack with blocks and make the highest score.',
                url: `${import.meta.env.BASE_URL}games/blockstack`,
                icon: new URL('../images/games/blockstack.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.blockstack'
            },{
                id: 7,
                name: 'Dino Run',
                description: 'Dino Run is an endless runner game in which Dino can run, fly and swim to fight a few enemies.',
                url: `${import.meta.env.BASE_URL}games/dinorun`,
                icon: new URL('../images/games/dinorun.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.dinorun'
            },{
                id: 8,
                name: 'Square Attack',
                description: 'Make the highest score with this war game.',
                url: `${import.meta.env.BASE_URL}games/squareattack`,
                icon: new URL('../images/games/squareattack.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.squareattack'
            },{
                id: 9,
                name: 'Down',
                description: 'Dodge as many obstacles as possible and score the best score you can.',
                url: `${import.meta.env.BASE_URL}games/down`,
                icon: new URL('../images/games/down.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.down'
            
            },{
                id: 10,
                name: 'Catch the ball',
                description: 'Minimalist and addictive game where you rotate the platform to catch the ball and score as many points as possible.',
                url: `${import.meta.env.BASE_URL}games/catchtheball`,
                icon: new URL('../images/games/catchtheball.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.catchtheball'
            }, {
                id: 11,
                name: 'Escape Extinction',
                description: 'Help the dinosaur escape from extinction.',
                url: `${import.meta.env.BASE_URL}games/escapeextinction`,
                icon: new URL('../images/games/escape-extinction.png', import.meta.url).href,
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.escapeextinction'
            }
        ]);
    });
}