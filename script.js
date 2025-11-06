document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Logika Dark/Light Mode ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    let isDarkMode = false;
    
    function loadTheme() {
        try {
            const storedTheme = localStorage.getItem('theme');
            if (storedTheme === 'dark') {
                isDarkMode = true;
                document.body.classList.add('dark-mode');
            } else {
                isDarkMode = false;
                document.body.classList.remove('dark-mode');
            }
        } catch (error) {
            console.error("Failed to load theme:", error);
        }
    }
    
    function toggleTheme() {
        isDarkMode = !isDarkMode;
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            try { localStorage.setItem('theme', 'dark'); } catch (e) { console.error(e); }
        } else {
            document.body.classList.remove('dark-mode');
            try { localStorage.setItem('theme', 'light'); } catch (e) { console.error(e); }
        }
    }
    
    themeToggleBtn.addEventListener('click', toggleTheme);
    loadTheme();

    // --- 2. Logika Generator Kata Sandi ---

    // Ambil Elemen DOM
    const passwordDisplay = document.getElementById('password-display');
    const copyBtn = document.getElementById('copy-btn');
    const lengthSlider = document.getElementById('length-slider');
    const lengthDisplay = document.getElementById('length-display');
    const uppercaseCheck = document.getElementById('uppercase-check');
    const lowercaseCheck = document.getElementById('lowercase-check');
    const numbersCheck = document.getElementById('numbers-check');
    const symbolsCheck = document.getElementById('symbols-check');
    const generateBtn = document.getElementById('generate-btn');

    // Kumpulan karakter
    const charSets = {
        uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        lowercase: "abcdefghijklmnopqrstuvwxyz",
        numbers: "0123456789",
        symbols: "!@#$%^&*()_+-=[]{}:;,.?"
    };

    // Fungsi untuk memperbarui tampilan angka di slider
    function updateLengthDisplay() {
        lengthDisplay.textContent = lengthSlider.value;
    }

    // Fungsi untuk membuat kata sandi
    function generatePassword() {
        const length = lengthSlider.value;
        let allowedChars = "";
        let password = "";
        
        // Bangun string karakter yang diizinkan
        if (uppercaseCheck.checked) allowedChars += charSets.uppercase;
        if (lowercaseCheck.checked) allowedChars += charSets.lowercase;
        if (numbersCheck.checked) allowedChars += charSets.numbers;
        if (symbolsCheck.checked) allowedChars += charSets.symbols;

        // Cek jika tidak ada opsi dipilih
        if (allowedChars.length === 0) {
            // (DITERJEMAHKAN)
            alert("Please select at least one character set!");
            passwordDisplay.value = "";
            return;
        }

        // Buat kata sandi
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * allowedChars.length);
            password += allowedChars[randomIndex];
        }

        passwordDisplay.value = password;
    }

    // Fungsi untuk menyalin ke clipboard
    function copyToClipboard() {
        const password = passwordDisplay.value;
        if (!password) return; // Jangan salin jika kosong

        try {
            navigator.clipboard.writeText(password);
            
            // Beri feedback visual
            const originalIcon = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';
            copyBtn.style.color = "var(--primary-color)";
            
            setTimeout(() => {
                copyBtn.innerHTML = originalIcon;
                copyBtn.style.color = "var(--text-color)";
            }, 1500);

        } catch (e) {
            console.error("Failed to copy:", e);
            // (DITERJEMAHKAN)
            alert("Failed to copy password.");
        }
    }

    // --- 3. Event Listeners ---
    
    // Update angka saat slider digeser
    lengthSlider.addEventListener('input', updateLengthDisplay);
    
    // Buat kata sandi saat tombol diklik
    generateBtn.addEventListener('click', generatePassword);
    
    // Salin saat tombol salin diklik
    copyBtn.addEventListener('click', copyToClipboard);

    // --- 4. Inisialisasi ---
    updateLengthDisplay(); // Atur angka panjang awal
    generatePassword(); // Buat kata sandi pertama saat halaman dimuat
});