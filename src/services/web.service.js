export function getWebApps() {
    return new Promise(resolve => {
        resolve([
            {
                id: 1,
                name: "iPapps App Manager",
                description: "apps App Manager is a modern, centralized management platform for mobile applications (Android and iOS). Designed as a powerful and sleek SaaS dashboard, it allows developers and creators to monitor key performance metrics, monetization, ad revenue (AdMob), and subscriptions (RevenueCat), as well as the overall status of their app portfolio in one place.",
                url: 'https://app-manager-demo.netlify.app/',
                images: [
                    new URL("../images/webapps/app-manager/01.png", import.meta.url).href,
                    new URL("../images/webapps/app-manager/02.png", import.meta.url).href,
                    new URL("../images/webapps/app-manager/03.png", import.meta.url).href,
                    new URL("../images/webapps/app-manager/04.png", import.meta.url).href,
                    new URL("../images/webapps/app-manager/05.png", import.meta.url).href,
                    new URL("../images/webapps/app-manager/06.png", import.meta.url).href,
                ],
                demo: true
            },
            {
                id: 2,
                name: "Hi Doctor",
                description: "Application for the management and control of patient appointments. \nTake control of your appointments and information about your patients.\nRecord appointments, patients, medications, and more in one place.",
                url: 'https://hidoctor-demo.netlify.app/',
                images: [
                    new URL("../images/webapps/hidoctor-dashboard/01.png", import.meta.url).href,
                    new URL("../images/webapps/hidoctor-dashboard/02.png", import.meta.url).href,
                    new URL("../images/webapps/hidoctor-dashboard/03.png", import.meta.url).href,
                    new URL("../images/webapps/hidoctor-dashboard/04.png", import.meta.url).href,
                ],
                demo: true
            },
            {
                id: 3,
                name: "Project Management for Freelancers",
                description: "Project management system to help freelancers to show projects, tasks and clients.",
                url: "https://project-management-freelancers-demo.netlify.app/",
                images: [
                    new URL("../images/webapps/pm/01.png", import.meta.url).href,
                    new URL("../images/webapps/pm/02.png", import.meta.url).href,
                    new URL("../images/webapps/pm/03.png", import.meta.url).href,
                    new URL("../images/webapps/pm/04.png", import.meta.url).href,
                    new URL("../images/webapps/pm/05.png", import.meta.url).href,
                    new URL("../images/webapps/pm/06.png", import.meta.url).href,
                ],
                demo: true
            },
            {
                id: 4,
                name: 'Manicomio Shop',
                description: "Manicomio shop is an urban clothing shop with main products such as t-shirts, snapbacks, sweatshirts, beanies, key chains, badge holders and more.\nI was develop a website with option to add items in cart and make electronic payments.",
                url: 'https://manicomioshop-demo.netlify.app/',
                images: [
                    new URL('../images/webapps/manicomioshop/01.png', import.meta.url).href,
                    new URL('../images/webapps/manicomioshop/02.png', import.meta.url).href,
                    new URL('../images/webapps/manicomioshop/03.png', import.meta.url).href,
                    new URL('../images/webapps/manicomioshop/04.png', import.meta.url).href,
                    new URL('../images/webapps/manicomioshop/05.png', import.meta.url).href,
                    new URL('../images/webapps/manicomioshop/06.png', import.meta.url).href,
                    new URL('../images/webapps/manicomioshop/07.png', import.meta.url).href
                ],
                demo: true
            },
            {
                id: 5,
                name: 'Whiteboard',
                description: 'Simple whiteboard to draw immediately, without login and without register.', 
                url: 'http://whiteboard-ipapps.netlify.app/',
                images: [
                    new URL('../images/webapps/whiteboard/01.png', import.meta.url).href,
                    new URL('../images/webapps/whiteboard/02.png', import.meta.url).href,
                    new URL('../images/webapps/whiteboard/03.png', import.meta.url).href
                ],
                demo: false
            },
            {
                id: 6,
                name: 'Math Solver Draw',
                description: 'Cards with addition and subtraction operations for children.', 
                url: 'http://math-solver-draw.netlify.app/',
                images: [
                    new URL('../images/webapps/math-solver-draw/01.png', import.meta.url).href,
                    new URL('../images/webapps/math-solver-draw/02.png', import.meta.url).href,
                    new URL('../images/webapps/math-solver-draw/03.png', import.meta.url).href
                ],
                demo: false
            },
            {
                id: 7,
                name: 'Restaurant',
                description: "Demo website for restaurants with background video at the top of the page, scroll animation, image animation and more.\nTo see the finished site please click in the button below.",
                url: 'https://gcipres-restaurant-demo.netlify.app/',
                images: [
                    new URL('../images/webapps/restaurant/01.png', import.meta.url).href,
                    new URL('../images/webapps/restaurant/02.png', import.meta.url).href,
                    new URL('../images/webapps/restaurant/03.png', import.meta.url).href,
                    new URL('../images/webapps/restaurant/04.png', import.meta.url).href,
                    new URL('../images/webapps/restaurant/05.png', import.meta.url).href
                ],
                demo: true
            }, {
                id: 8,
                name: 'Gym',
                description: 'Demo website for gym bussiness with scroll animation, lessons info, trainers info and pricing infor. \nTo see the finished site please click in the button below.',
                url: 'https://gym-demo.netlify.app/',
                images: [
                    new URL('../images/webapps/gym/01.png', import.meta.url).href,
                    new URL('../images/webapps/gym/02.png', import.meta.url).href,
                    new URL('../images/webapps/gym/03.png', import.meta.url).href,
                    new URL('../images/webapps/gym/04.png', import.meta.url).href,
                    new URL('../images/webapps/gym/05.png', import.meta.url).href,
                ],
                demo: true
            }, {
                id: 9,
                name: 'Travel Mexico',
                description: 'Demo website for all states of Mexico Republic. \nTo see the finished site please click in the button below.',
                url: 'https://travel-mexico-demo.netlify.app/',
                images: [
                    new URL('../images/webapps/travelmexico/01.png', import.meta.url).href,
                    new URL('../images/webapps/travelmexico/02.png', import.meta.url).href,
                    new URL('../images/webapps/travelmexico/03.png', import.meta.url).href,
                    new URL('../images/webapps/travelmexico/04.png', import.meta.url).href
                ],
                demo: true
            }, {
                id: 10,
                name: 'Tattoo Shop',
                description: 'Tattoo Shop demo website with home, about, out team and contact section.', 
                url: 'http://tattooshop-demo.netlify.app/',
                images: [
                    new URL('../images/webapps/tattooshop/01.png', import.meta.url).href,
                    new URL('../images/webapps/tattooshop/02.png', import.meta.url).href,
                    new URL('../images/webapps/tattooshop/03.png', import.meta.url).href,
                    new URL('../images/webapps/tattooshop/04.png', import.meta.url).href
                ],
                demo: true
            }
        ]);
    });
}