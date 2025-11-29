import React, { useState, useRef, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// ------------------ Text Translations ------------------
const translations = {
    title: {
        en: "Smart Farming System for Crop Disease Monitoring",
        hi: "फसल रोग निगरानी के लिए स्मार्ट खेती प्रणाली"
    },
    subtitle: {
        en: "Empowering farmers with instant diagnosis and actionable insights.",
        hi: "किसानों को त्वरित निदान और उपयोगी सुझाव प्रदान करना।"
    },
    uploadSectionTitle: {
        en: "Upload Plant Image for Health Analysis",
        hi: "फसल स्वास्थ्य विश्लेषण के लिए पौधे की तस्वीर अपलोड करें"
    },
    uploadButton: {
        en: "Choose Image",
        hi: "तस्वीर चुनें"
    },
    placeholderMessage: {
        en: "No image selected",
        hi: "कोई छवि चयनित नहीं"
    },
    quoteHeading: {
        en: "Farming Wisdom & Inspiration",
        hi: "खेती से जुड़ी प्रेरणादायक बातें"
    }
};

const quotes = [
    {
        en: "Agriculture is the most healthful, most useful, and most noble employment of man.",
        hi: "कृषि मनुष्य का सबसे स्वास्थ्यप्रद, सबसे उपयोगी और सबसे श्रेष्ठ कार्य है।",
        author: "George Washington"
    },
    {
        en: "The farmer is the only man in our economy who buys everything at retail, sells everything at wholesale, and pays the freight both ways.",
        hi: "किसान हमारी अर्थव्यवस्था का वह व्यक्ति है जो खुदरा में खरीदता है, थोक में बेचता है और दोनों तरफ का खर्च वहन करता है।",
        author: "John F. Kennedy"
    }
];

// ------------------ Firebase Config ------------------
const firebaseConfig = typeof window !== 'undefined' && window.__firebase_config 
    ? JSON.parse(window.__firebase_config) 
    : null;
const initialAuthToken = typeof window !== 'undefined' && window.__initial_auth_token 
    ? window.__initial_auth_token 
    : null;
const appId = typeof window !== 'undefined' && window.__app_id 
    ? window.__app_id 
    : "default-app-id";

let app, dbInstance, authInstance;
if (firebaseConfig) {
    app = initializeApp(firebaseConfig);
    authInstance = getAuth(app);
    dbInstance = getFirestore(app);
}

// ------------------ MAIN COMPONENT ------------------
const App = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [fileName, setFileName] = useState(translations.placeholderMessage.en);
    const [isAuthReady, setIsAuthReady] = useState(false);
    const [userId, setUserId] = useState(null);

    const fileInputRef = useRef(null);

    // ------------------ Firebase Auth Setup ------------------
    useEffect(() => {
        if (!authInstance) {
            setIsAuthReady(true);
            return;
        }

        const setupAuth = async () => {
            try {
                if (initialAuthToken) {
                    await signInWithCustomToken(authInstance, initialAuthToken);
                } else {
                    await signInAnonymously(authInstance);
                }
            } catch (error) {
                console.error("Firebase sign-in failed:", error);
            }
        };

        const unsubscribe = onAuthStateChanged(authInstance, (user) => {
            if (user) setUserId(user.uid);
            else setupAuth();
            setIsAuthReady(true);
        });

        return () => unsubscribe();
    }, []);

    // ------------------ Handlers ------------------
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setFileName(file.name);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const imageUrl = selectedFile
        ? URL.createObjectURL(selectedFile)
        : "https://i.pinimg.com/1200x/05/ec/3c/05ec3c4947bb06570e251ef73fe2c202.jpg";

    // ------------------ UI ------------------
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-100 to-teal-100 text-gray-800 font-sans relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-green-300 rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-300 rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-teal-300 rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
            
            <div className="relative z-10">
            
            {/* Header */}
            <header className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 p-8 shadow-2xl text-white backdrop-blur-sm">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight drop-shadow-lg">{translations.title.en}</h1>
                        <h2 className="text-xl md:text-2xl opacity-90 mt-2 drop-shadow-md">{translations.title.hi}</h2>
                    </div>
                    <div className="text-sm opacity-80 text-right hidden md:block">
                        {isAuthReady ? <p>Welcome!</p> : <p>Connecting...</p>}
                    </div>
                </div>
            </header>

            {/* Body */}
            <main className="max-w-6xl mx-auto px-4 py-12 md:px-8">

                {/* Subtitle */}
                <div className="text-center mb-12">
                    <p className="text-2xl md:text-3xl text-green-900 font-medium mb-2">{translations.subtitle.en}</p>
                    <p className="text-xl md:text-2xl text-green-700">{translations.subtitle.hi}</p>
                </div>

                {/* Upload Section */}
                <div className="bg-white/90 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border-t-8 border-emerald-500 hover:shadow-emerald-200 transition-all duration-300">
                    <h3 className="text-3xl font-bold text-emerald-800 mb-8 text-center">
                        {translations.uploadSectionTitle.en}
                    </h3>
                    <p className="text-xl text-emerald-700 mb-8 text-center">{translations.uploadSectionTitle.hi}</p>

                    <div className="flex flex-col lg:flex-row gap-10 items-center">

                        {/* Image Preview */}
                        <div className="lg:w-1/2 w-full">
                            <div className="w-full aspect-square max-w-md mx-auto bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 rounded-2xl border-4 border-dashed border-emerald-400 flex items-center justify-center shadow-xl overflow-hidden mb-4 hover:border-emerald-600 transition-colors">
                                <img
                                    src={imageUrl}
                                    alt="Selected plant"
                                    className={`object-cover w-full h-full ${selectedFile ? "scale-100" : "opacity-30 scale-90"} transition-all duration-300`}
                                />
                            </div>
                            <p className="text-center text-base text-gray-700 font-medium">
                                <strong className="text-emerald-800">Selected:</strong> {fileName}
                            </p>
                        </div>

                        {/* Button */}
                        <div className="lg:w-1/2 w-full flex flex-col justify-center items-center space-y-6">

                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                            />

                            <button
                                onClick={triggerFileInput}
                                className="group relative w-full max-w-sm py-6 px-10 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 hover:from-emerald-600 hover:via-green-600 hover:to-teal-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-emerald-500/50 transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-4 overflow-hidden"
                            >
                                <span className="text-3xl">🌿</span>
                                <span className="relative z-10">{translations.uploadButton.en}</span>
                            </button>
                            
                            <p className="text-lg text-gray-600 text-center font-medium">
                                {translations.uploadButton.hi}
                            </p>

                            {selectedFile && (
                                <div className="mt-4 p-5 bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-400 rounded-xl shadow-lg">
                                    <p className="text-emerald-800 text-center font-bold text-lg flex items-center justify-center gap-2">
                                        <span className="text-2xl">✓</span>
                                        <span className="animate-pulse">Image loaded — Ready for AI analysis!</span>
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quotes */}
                <section className="mt-16 bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border-t-8 border-yellow-500">
                    <h3 className="text-2xl md:text-3xl font-bold text-yellow-800 mb-8 text-center">
                        {translations.quoteHeading.en}
                    </h3>
                    <p className="text-xl text-yellow-700 mb-8 text-center">{translations.quoteHeading.hi}</p>

                    <div className="space-y-6 max-w-3xl mx-auto">
                        {quotes.map((q, i) => (
                            <div key={i} className="bg-gradient-to-r from-white to-emerald-50 border-l-8 border-emerald-600 pl-6 pr-6 py-6 rounded-r-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                                <p className="text-lg md:text-xl text-gray-800 italic mb-3 leading-relaxed">"{q.en}"</p>
                                <p className="text-base md:text-lg text-gray-600 italic mb-4 leading-relaxed">"{q.hi}"</p>
                                <p className="text-sm md:text-base text-emerald-700 font-semibold">— {q.author}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gradient-to-r from-green-700 via-emerald-700 to-green-800 text-white py-6 mt-16">
                <div className="max-w-6xl mx-auto text-center">
                    <p className="text-base md:text-lg font-medium">
                        © 2024 Smart Farming System — Powered by AI & Real-Time Insights
                    </p>
                </div>
            </footer>
            </div>
        </div>
    );
};

export default App;