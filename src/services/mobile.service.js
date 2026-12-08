export function getMobileApps() {
    return new Promise(resolve => {
        resolve([
            {
                id: 1,
                name: 'Safe Money',
                description: 'With Safe Money you can keep track of your money. Safe Money will allow you to register the income, expenses and savings you have. It will also show you reports of your balance and monthly reports with the registered information',
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.safe',
                // huawei: 'https://google.com',
                // apple: 'https://google.com',
                icon: new URL('../images/mobileapps/safemoney.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/safe money/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/safe money/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/safe money/3.png', import.meta.url).href,
                    new URL('../images/mobileapps/safe money/4.png', import.meta.url).href,
                ],
                category: 'Finance',
                stack: 'React Native, Expo, Firebase, Sqlite'
            },
            {
                id: 2,
                name: 'Boxing Timer',
                description: "With Boxing Timer you can make workout round per round with a break with time configurable. \nTrain like a pro!",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.workouttimer',
                icon: new URL('../images/mobileapps/boxingtimer.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/boxing timer/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/boxing timer/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/boxing timer/3.png', import.meta.url).href,
                    new URL('../images/mobileapps/boxing timer/4.png', import.meta.url).href,
                    new URL('../images/mobileapps/boxing timer/5.png', import.meta.url).href,
                    new URL('../images/mobileapps/boxing timer/6.png', import.meta.url).href,
                ],
                category: 'Health',
                stack: 'React Native, Expo'
            },
            {
                id: 3,
                name: 'Eisenhower Matrix',
                description: "Prioritize tasks easily with a simple and clean Eisenhower Matrix tool.",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.eisenhower',
                icon: new URL('../images/mobileapps/eisenhower.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/eisenhower matrix/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/eisenhower matrix/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/eisenhower matrix/3.png', import.meta.url).href,
                    new URL('../images/mobileapps/eisenhower matrix/4.png', import.meta.url).href,
                    new URL('../images/mobileapps/eisenhower matrix/5.png', import.meta.url).href,
                ],
                category: 'Productivity', // Completa el stack si hace falta
            },
            {
                id: 4,
                name: 'Savings',
                description: "With Savings, meet your financial goals. Track, achieve, and thrive!",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.savings',
                icon: new URL('../images/mobileapps/savings.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/savings/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/savings/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/savings/3.png', import.meta.url).href,
                ],
                category: 'Finance',
                stack: 'React Native, Expo'
            },
            {
                id: 5,
                name: 'Activity Log',
                description: "Do you want to know how much time you spend on social networks? How long do you spleep? How many kilometerrs do you run?.\nWith Activity Log keep track of your daily activities!",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.activitylog',
                icon: new URL('../images/mobileapps/activitylog.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/activity log/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/activity log/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/activity log/3.png', import.meta.url).href,
                    new URL('../images/mobileapps/activity log/4.png', import.meta.url).href,
                    new URL('../images/mobileapps/activity log/5.png', import.meta.url).href,
                ],
                category: 'Productivity',
                stack: 'React Native, Expo, Firebase, Sqlite'
            },
            {
                id: 6,
                name: 'Quotes',
                description: "With Quotes you can add your favorite quotes and keep them in one place. You can also share your quotes with your friends.",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.quotes',
                icon: new URL('../images/mobileapps/quotes.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/quotes/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/quotes/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/quotes/3.png', import.meta.url).href,
                    new URL('../images/mobileapps/quotes/4.png', import.meta.url).href,
                ],
                category: 'Education',
                stack: 'React Native, Expo, Firebase, Sqlite'
            },
            {
                id: 7,
                name: 'Make It A Habit',
                description: "With Make It A Habit you can keep track of your habits so that you can easily fulfill them! It is scientifically proven that with 21 days you do an activity, it becomes a habit.\nWith Make It A Habit you can set reminders to your habits and thus keep a very simple control of your process.\nYou can also keep your goals and keep track of progress",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.makehabit',
                icon: new URL('../images/mobileapps/makeitahabit.jpg', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/make it a habit/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/make it a habit/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/make it a habit/3.png', import.meta.url).href,
                    new URL('../images/mobileapps/make it a habit/4.png', import.meta.url).href,
                    new URL('../images/mobileapps/make it a habit/5.png', import.meta.url).href,
                    new URL('../images/mobileapps/make it a habit/6.png', import.meta.url).href,
                    new URL('../images/mobileapps/make it a habit/7.png', import.meta.url).href,
                ],
                category: 'Productivity',
                stack: 'React Native, Expo, Firebase, Sqlite'
            },
            {
                id: 8,
                name: 'Focus Day',
                description: "Create your priority list and focus on completing it.\nWith Focus Day you can create a list of tasks for each day and you can complete each of them.",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.focusday',
                icon: new URL('../images/mobileapps/focus.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/focus day/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/focus day/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/focus day/3.png', import.meta.url).href,
                ],
                category: 'Productivity',
                stack: 'React Native, Expo, Firebase, Sqlite'
            },
            {
                id: 9,
                name: 'SoloNote',
                description: "App for simple todo-list with one note only.",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.solonote',
                icon: new URL('../images/mobileapps/solonote.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/solonote/1.png', import.meta.url).href,
                    new URL('../images/mobileapps/solonote/2.png', import.meta.url).href,
                    new URL('../images/mobileapps/solonote/3.png', import.meta.url).href,
                    new URL('../images/mobileapps/solonote/4.png', import.meta.url).href,
                ],
                category: 'Productivity',
                stack: 'React Native, Expo, Revenuecat'
            },
            {
                id: 10,
                name: 'Roll The Dice',
                description: "App to shake your device to roll the dice.",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.rollthedice',
                icon: new URL('../images/mobileapps/rollthedice.png', import.meta.url).href,
                images: [
                    new URL('../images/mobileapps/roll the dice/1.webp', import.meta.url).href,
                    new URL('../images/mobileapps/roll the dice/2.webp', import.meta.url).href,
                    new URL('../images/mobileapps/roll the dice/3.webp', import.meta.url).href,
                    new URL('../images/mobileapps/roll the dice/4.webp', import.meta.url).href,
                ],
                category: 'Entertainment',
                stack: 'React Native, Expo'
            },
            {
                id: 11,
                name: 'Simple Meditation',
                description: "Do you want and application simply to control the time of your meditation without so many options?.\nWhit Simple Meditation you have a configurable timer to set the time you want to meditate.",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.simplemeditation',
                icon: new URL('../images/mobileapps/simplemeditation.png', import.meta.url).href,
                images: [
                    
                ],
                category: 'Health',
                stack: 'React Native, Expo, Firebase'
            },
            {
                id: 12,
                name: 'Dark Chronometer',
                description: "Simple chronometer/timer with black background and big numbers",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.darkchronometer',
                icon: new URL('../images/mobileapps/darkchronometer.png', import.meta.url).href,
                images: [
                    
                ],
                category: 'Productivity',
                stack: 'React Native, Expo'
            },
            {
                id: 13,
                name: 'Progress',
                description: 'Never leave your projects unfinished, registered and keep track of your projects.\nWith Progress you can register your projects and goals keeping track of your progress',
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.progress',
                icon: new URL('../images/mobileapps/progress.png', import.meta.url).href,
                images: [
                    
                ],
                category: 'Productivity',
                stack: 'React Native, Expo, Firebase'
            },
            {
                id: 14,
                name: 'Simple To Do List',
                description: "Is it impossible for you to remember all your pending tasks?.\nSimplet Todo List is the solution, register your entire to-do list and don't forget to do any task",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.simpletodolist',
                icon: new URL('../images/mobileapps/simpletodolist.png', import.meta.url).href,
                images: [
                    
                ],
                category: 'Productivity',
                stack: 'React Native, Expo, Firebase'
            },
            {
                id: 15,
                name: 'Book Summary',
                description: "Do you want to have a summary of your books but don't want to scratch them? With Book Summary, underline your books digitally and keep them as new!.\nYou can take a photo of the page you want to underline or if it is a e-book take a capture and underline in Book Summary to have all the summary of your books in one place.\nYou will also have the option to share your summaries.",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.summarybook',
                icon: new URL('../images/mobileapps/booksummary.png', import.meta.url).href,
                images: [
                    
                ],
                category: 'Utilities',
                stack: 'React Native, Expo, Firebase'
            },
            {
                id: 16,
                name: "What's the cost?",
                description: "Are you a freelancer and need help to calculate the cost of a project?.\nWith \"What is the cost?\" you can calculate the cost per hour and create tasks to calculate the total cost of the project.",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.whatsthecost',
                icon: new URL('../images/mobileapps/whatsthecost.png', import.meta.url).href,
                images: [
                    
                ],
                category: 'Finance',
                stack: 'React Native, Expo, Firebase'
            },
            {
                id: 17,
                name: 'Schoodle',
                description: "Add your calendars in an easy and simple way. Don't forget any dates on your homework, tests and events!",
                google: 'https://play.google.com/store/apps/details?id=com.ipappslab.schoodle',
                icon: new URL('../images/mobileapps/schoodle.png', import.meta.url).href,
                images: [

                ],
                category: 'Productivity',
                stack: 'Ionic, Expo, Firebase'
            }
        ]);
    });
}