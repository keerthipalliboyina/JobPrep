import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDwjEoJORALbigxrS7epm47PSi4RIp56Wg",
    authDomain: "jobprep-e8a23.firebaseapp.com",
    projectId: "jobprep-e8a23",
    storageBucket: "jobprep-e8a23.firebasestorage.app",
    messagingSenderId: "114640956140",
    appId: "1:114640956140:web:52dea60d02d399070dd3c9",
    measurementId: "G-9BTDFNMSTQ"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { auth };