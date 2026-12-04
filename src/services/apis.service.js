export function getAPIs() {
    return new Promise(resolve => {
        resolve([
            {
                id: 1,
                name: "Python | OAuth2 | FastAPI",
                description: "Rest API for OAuth2 authentication developed with Python and FastAPI.",
                url: 'https://github.com/gcipres/fastapi-auth',
                images: [
                    new URL("../images/apis/oauth2-fastapi.png", import.meta.url).href,
                ]
            },{
                id: 2,
                name: "Python | FastAPI | FastMail",
                description: "Rest API for send emails.",
                url: 'https://github.com/gcipres/fastapi-email-sender',
                images: [
                    new URL("../images/apis/fastmail.png", import.meta.url).href,
                ]
            },{
                id: 3,
                name: "Python | FastAPI | ReactJS | MySQL | Docker",
                description: "Template to build Frontend, Backend and Database with docker compose.",
                url: 'https://github.com/gcipres/fullstack-docker',
                images: [
                    new URL("../images/apis/fullstack-docker.png", import.meta.url).href,
                ]
            }, {
                id: 4,
                name: "React Native | Firebase",
                description: "Login with react native and firebase.",
                url: "https://github.com/gcipres/react-native-firebase-auth",
                images: [
                    new URL("../images/apis/react-native-firebase.png", import.meta.url).href
                ]
            }
        ]);
    });
}