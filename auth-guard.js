// =======================================================
// JobPrep - Authentication Guard & Firestore Service Module
// =======================================================

import {
    auth,
    db,
    signOut,
    onAuthStateChanged,
    doc,
    setDoc,
    getDoc,
    updateDoc,
    deleteDoc,
    collection,
    getDocs,
    serverTimestamp
} from "./firebase.js";

let currentUser = null;
let currentUserProfile = null;

/**
 * Initialize Authentication Guard for a page.
 * @param {Object} config
 * @param {boolean} config.requireAuth - If true, redirects unauthenticated users to login.html
 * @param {boolean} config.redirectIfAuth - If true, redirects authenticated users to home.html
 * @param {Function} config.onUserReady - Callback when user and profile data are available
 */
export function initAuthGuard(config = {}) {
    const {
        requireAuth = true,
        redirectIfAuth = false,
        onUserReady = null
    } = config;

    // Optional loading overlay for protected pages to prevent content flashing
    let loadingOverlay = null;
    if (requireAuth && !document.getElementById("authLoadingOverlay")) {
        loadingOverlay = document.createElement("div");
        loadingOverlay.id = "authLoadingOverlay";
        loadingOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: #f8fafc;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            font-family: system-ui, -apple-system, sans-serif;
            color: #1e293b;
            transition: opacity 0.25s ease;
        `;
        loadingOverlay.innerHTML = `
            <div style="width: 48px; height: 48px; border: 4px solid #e2e8f0; border-top-color: #2563eb; border-radius: 50%; animation: authSpin 0.8s linear infinite;"></div>
            <p style="margin-top: 16px; font-weight: 500; font-size: 15px;">Loading JobPrep...</p>
            <style>
                @keyframes authSpin {
                    to { transform: rotate(360deg); }
                }
            </style>
        `;
        document.body.appendChild(loadingOverlay);
    }

    onAuthStateChanged(auth, async (user) => {
        if (user) {
            currentUser = user;
            if (redirectIfAuth) {
                window.location.replace("home.html");
                return;
            }

            try {
                currentUserProfile = await fetchUserProfile(user.uid, user);
            } catch (err) {
                console.warn("Could not load Firestore profile, using auth data:", err);
                currentUserProfile = {
                    name: user.displayName || "Student",
                    email: user.email,
                    photoURL: user.photoURL || ""
                };
            }

            setupGlobalUI(user, currentUserProfile);

            if (loadingOverlay) {
                loadingOverlay.style.opacity = "0";
                setTimeout(() => loadingOverlay.remove(), 250);
            }

            if (typeof onUserReady === "function") {
                onUserReady(user, currentUserProfile);
            }
        } else {
            currentUser = null;
            currentUserProfile = null;

            if (requireAuth) {
                window.location.replace("login.html");
                return;
            }

            if (loadingOverlay) {
                loadingOverlay.remove();
            }

            if (typeof onUserReady === "function") {
                onUserReady(null, null);
            }
        }
    });
}

/**
 * Setup common header elements (profile button, dropdown, logout, mobile menu toggle).
 */
function setupGlobalUI(user, profile) {
    const displayName = profile.name || user.displayName || "Student";
    const photoURL = profile.photoURL || user.photoURL || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

    // Update username display in header if element exists
    const usernameEl = document.getElementById("username");
    if (usernameEl) {
        usernameEl.textContent = displayName;
    }

    const welcomeEl = document.getElementById("welcome");
    if (welcomeEl) {
        welcomeEl.textContent = displayName;
    }

    const userEmailEl = document.getElementById("userEmail");
    if (userEmailEl) {
        userEmailEl.textContent = user.email || "";
    }

    const profileImgEl = document.getElementById("profileImage");
    if (profileImgEl && photoURL) {
        profileImgEl.src = photoURL;
    }

    // Bind dropdown click
    const profileBtn = document.getElementById("profileBtn");
    const dropdown = document.getElementById("dropdown");
    if (profileBtn && dropdown) {
        profileBtn.onclick = (e) => {
            e.stopPropagation();
            dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
        };

        document.addEventListener("click", () => {
            dropdown.style.display = "none";
        });
    }

    // Bind logout buttons
    document.querySelectorAll(".logout-btn, #logoutBtn, [onclick*='logout']").forEach((btn) => {
        btn.removeAttribute("onclick");
        btn.onclick = async (e) => {
            e.preventDefault();
            await performLogout();
        };
    });

    // Mobile sidebar toggle
    setupMobileSidebar();
}

/**
 * Setup mobile sidebar drawer toggle
 */
function setupMobileSidebar() {
    let toggleBtn = document.getElementById("sidebarToggle");
    const sidebar = document.querySelector(".sidebar");
    
    if (!toggleBtn && sidebar) {
        const header = document.querySelector(".header, .page-header, header");
        if (header) {
            toggleBtn = document.createElement("button");
            toggleBtn.id = "sidebarToggle";
            toggleBtn.className = "sidebar-toggle-btn";
            toggleBtn.setAttribute("aria-label", "Toggle Menu");
            toggleBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;
            header.insertBefore(toggleBtn, header.firstChild);
        }
    }

    if (toggleBtn && sidebar) {
        toggleBtn.onclick = (e) => {
            e.stopPropagation();
            sidebar.classList.toggle("open");
        };

        document.addEventListener("click", (e) => {
            if (sidebar.classList.contains("open") && !sidebar.contains(e.target) && e.target !== toggleBtn) {
                sidebar.classList.remove("open");
            }
        });
    }
}

/**
 * Handle user logout cleanly with Firebase Auth.
 */
export async function performLogout() {
    const confirmLogout = confirm("Are you sure you want to logout from JobPrep?");
    if (!confirmLogout) return;

    try {
        await signOut(auth);
        localStorage.removeItem("isLoggedIn");
        window.location.replace("login.html");
    } catch (error) {
        console.error("Logout Error:", error);
        alert("Failed to logout. Please check your connection.");
    }
}

// =======================================================
// Firestore Database Operations
// =======================================================

/**
 * Fetch or initialize a user's profile document in Firestore.
 */
export async function fetchUserProfile(uid, fallbackUser = {}) {
    const userRef = doc(db, "users", uid);
    const snap = await getDoc(userRef);

    if (snap.exists()) {
        return snap.data();
    } else {
        const initialData = {
            uid: uid,
            name: fallbackUser.displayName || "Student",
            email: fallbackUser.email || "",
            photoURL: fallbackUser.photoURL || "",
            college: "",
            branch: "",
            year: "",
            cgpa: "",
            skills: "",
            company: "",
            role: "",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };
        await setDoc(userRef, initialData, { merge: true });
        return initialData;
    }
}

/**
 * Update user profile in Firestore.
 */
export async function updateUserProfile(uid, profileData) {
    const userRef = doc(db, "users", uid);
    const dataToSave = {
        ...profileData,
        updatedAt: serverTimestamp()
    };
    await setDoc(userRef, dataToSave, { merge: true });
    return dataToSave;
}

/**
 * Get category progress for the current user.
 */
export async function getUserProgress(uid, category) {
    try {
        const progRef = doc(db, "users", uid, "progress", category);
        const snap = await getDoc(progRef);
        if (snap.exists()) {
            return snap.data();
        }
    } catch (e) {
        console.warn("Error fetching progress from Firestore, checking localStorage:", e);
    }
    const local = localStorage.getItem(`progress_${category}`);
    return local ? JSON.parse(local) : { completed: [] };
}

/**
 * Save category progress for the current user.
 */
export async function saveUserProgress(uid, category, progressData) {
    localStorage.setItem(`progress_${category}`, JSON.stringify(progressData));
    if (!uid) return;
    try {
        const progRef = doc(db, "users", uid, "progress", category);
        await setDoc(progRef, {
            ...progressData,
            updatedAt: serverTimestamp()
        }, { merge: true });
    } catch (e) {
        console.warn("Could not sync progress to Firestore:", e);
    }
}

/**
 * Get all favorites for user.
 */
export async function getUserFavorites(uid) {
    if (!uid) {
        return JSON.parse(localStorage.getItem("jobprep_favorites") || "[]");
    }
    try {
        const favCol = collection(db, "users", uid, "favorites");
        const snap = await getDocs(favCol);
        const favs = [];
        snap.forEach(docSnap => favs.push({ id: docSnap.id, ...docSnap.data() }));
        return favs;
    } catch (e) {
        console.warn("Failed to fetch favorites from Firestore:", e);
        return JSON.parse(localStorage.getItem("jobprep_favorites") || "[]");
    }
}

/**
 * Add or remove a favorite item.
 */
export async function toggleUserFavorite(uid, item) {
    const itemId = String(item.id || item.title).replace(/[^a-zA-Z0-9_-]/g, "_");
    let localFavs = JSON.parse(localStorage.getItem("jobprep_favorites") || "[]");
    const existingIndex = localFavs.findIndex(f => f.title === item.title && f.category === item.category);

    let isFavorited = false;
    if (existingIndex >= 0) {
        localFavs.splice(existingIndex, 1);
        isFavorited = false;
    } else {
        localFavs.push({ ...item, id: itemId, addedAt: new Date().toISOString() });
        isFavorited = true;
    }
    localStorage.setItem("jobprep_favorites", JSON.stringify(localFavs));

    if (uid) {
        try {
            const itemRef = doc(db, "users", uid, "favorites", itemId);
            if (isFavorited) {
                await setDoc(itemRef, {
                    ...item,
                    id: itemId,
                    createdAt: serverTimestamp()
                });
            } else {
                await deleteDoc(itemRef);
            }
        } catch (e) {
            console.warn("Failed to update favorite in Firestore:", e);
        }
    }
    return isFavorited;
}

/**
 * Get user notes.
 */
export async function getUserNotes(uid) {
    if (!uid) {
        return JSON.parse(localStorage.getItem("jobprep_notes") || "{}");
    }
    try {
        const notesCol = collection(db, "users", uid, "notes");
        const snap = await getDocs(notesCol);
        const notesMap = {};
        snap.forEach(d => {
            notesMap[d.id] = d.data();
        });
        return notesMap;
    } catch (e) {
        console.warn("Failed to fetch notes from Firestore:", e);
        return JSON.parse(localStorage.getItem("jobprep_notes") || "{}");
    }
}

/**
 * Save a note for a problem or topic.
 */
export async function saveUserNote(uid, noteId, noteData) {
    const cleanId = String(noteId).replace(/[^a-zA-Z0-9_-]/g, "_");
    const localNotes = JSON.parse(localStorage.getItem("jobprep_notes") || "{}");
    localNotes[cleanId] = noteData;
    localStorage.setItem("jobprep_notes", JSON.stringify(localNotes));

    if (uid) {
        try {
            const noteRef = doc(db, "users", uid, "notes", cleanId);
            await setDoc(noteRef, {
                ...noteData,
                updatedAt: serverTimestamp()
            }, { merge: true });
        } catch (e) {
            console.warn("Failed to save note in Firestore:", e);
        }
    }
}

/**
 * Delete a user note.
 */
export async function deleteUserNote(uid, noteId) {
    const cleanId = String(noteId).replace(/[^a-zA-Z0-9_-]/g, "_");
    const localNotes = JSON.parse(localStorage.getItem("jobprep_notes") || "{}");
    delete localNotes[cleanId];
    localStorage.setItem("jobprep_notes", JSON.stringify(localNotes));

    if (uid) {
        try {
            const noteRef = doc(db, "users", uid, "notes", cleanId);
            await deleteDoc(noteRef);
        } catch (e) {
            console.warn("Failed to delete note from Firestore:", e);
        }
    }
}

/**
 * Save quiz score result.
 */
export async function saveQuizResult(uid, result) {
    const quizId = `${result.topic}_${Date.now()}`.replace(/[^a-zA-Z0-9_-]/g, "_");
    const localScores = JSON.parse(localStorage.getItem("jobprep_quiz_results") || "[]");
    localScores.unshift({ ...result, id: quizId, timestamp: new Date().toISOString() });
    localStorage.setItem("jobprep_quiz_results", JSON.stringify(localScores.slice(0, 50)));

    if (uid) {
        try {
            const quizRef = doc(db, "users", uid, "quizResults", quizId);
            await setDoc(quizRef, {
                ...result,
                id: quizId,
                createdAt: serverTimestamp()
            });
        } catch (e) {
            console.warn("Failed to save quiz result in Firestore:", e);
        }
    }
}

/**
 * Fetch all quiz results.
 */
export async function getQuizResults(uid) {
    if (!uid) {
        return JSON.parse(localStorage.getItem("jobprep_quiz_results") || "[]");
    }
    try {
        const quizCol = collection(db, "users", uid, "quizResults");
        const snap = await getDocs(quizCol);
        const results = [];
        snap.forEach(d => results.push({ id: d.id, ...d.data() }));
        return results;
    } catch (e) {
        console.warn("Failed to fetch quiz results from Firestore:", e);
        return JSON.parse(localStorage.getItem("jobprep_quiz_results") || "[]");
    }
}

/**
 * Show a toast notification on the page.
 */
export function showToast(message, type = "info") {
    let toastContainer = document.getElementById("toastContainer");
    if (!toastContainer) {
        toastContainer = document.createElement("div");
        toastContainer.id = "toastContainer";
        toastContainer.style.cssText = `
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 99999;
            display: flex;
            flex-direction: column;
            gap: 10px;
            pointer-events: none;
        `;
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement("div");
    const bgColors = {
        success: "#10b981",
        error: "#ef4444",
        warning: "#f59e0b",
        info: "#2563eb"
    };
    const icons = {
        success: "fa-circle-check",
        error: "fa-circle-xmark",
        warning: "fa-triangle-exclamation",
        info: "fa-circle-info"
    };

    toast.style.cssText = `
        background: ${bgColors[type] || bgColors.info};
        color: #ffffff;
        padding: 12px 18px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1);
        display: flex;
        align-items: center;
        gap: 10px;
        pointer-events: auto;
        animation: toastSlideIn 0.3s ease;
        max-width: 360px;
    `;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "toastFadeOut 0.3s ease forwards";
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}
