const questions = [
    {
        question: "Penemuan fosil rahang dan gigi **Meganthropus Paleojavanicus** dicirikan dengan ukuran yang sangat besar dan kuat. Apa implikasi utama dari ciri fisik ini terhadap pola hidup Meganthropus?",
        type: "radio", // Soal Analisis
        options: {
            A: "Mereka adalah pemakan daging (karnivora) yang utama.",
            B: "Mereka mampu membuat peralatan batu yang canggih.",
            C: "Mereka diperkirakan sebagian besar adalah **pemakan tumbuh-tumbuhan** dengan makanan keras.", // Correct
            D: "Mereka hidup secara menetap (sedenter) dan bertani.",
            E: "Mereka memiliki kemampuan bicara yang maju."
        },
        answer: "C",
        info: "Rahang dan gigi yang besar dan kuat pada Meganthropus Paleojavanicus mengindikasikan bahwa mereka sebagian besar adalah pemakan tumbuh-tumbuhan (herbivora) yang mengonsumsi makanan yang keras dan berserat, membutuhkan otot kunyah yang kuat."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Kelompok **Pithecanthropus** secara kronologis diperkirakan hidup di antara periode Meganthropus dan Homo. Rentang waktu ini paling tepat digolongkan dalam masa?",
        type: "radio", // Soal Kontekstual/Analisis Lini Masa
        options: {
            A: "2 juta - 1 juta tahun yang lalu (Pleistosen Bawah)",
            B: "1 juta - 300.000 tahun yang lalu (Pleistosen Tengah)", // Correct
            C: "300.000 - 40.000 tahun yang lalu (Pleistosen Atas)",
            D: "40.000 tahun yang lalu - sekarang (Holosen)",
            E: "5 juta - 2 juta tahun yang lalu (Pliosen)"
        },
        answer: "B",
        info: "Kelompok Pithecanthropus, termasuk *Pithecanthropus Erectus*, secara umum hidup pada masa Pleistosen Tengah, sekitar 1 juta hingga 300.000 tahun yang lalu. (Meganthropus: Pleistosen Bawah, Homo: Pleistosen Atas/Holosen)."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Pilih *dua* jenis manusia purba dari kelompok **Homo** yang fosilnya ditemukan di Indonesia dan menunjukkan ciri-ciri yang relatif 'lebih modern' dibandingkan Pithecanthropus!",
        type: "checkbox", // Multiple correct answers
        options: {
            A: "Homo Erectus",
            B: "Homo Soloensis", // Correct - Volume otak lebih besar, otot tengkuk menyusut (mendekati Homo Sapiens)
            C: "Homo Neanderthalensis",
            D: "Homo Wajakensis", // Correct - Volume otak besar (~1630 cc), diklasifikasikan sebagai *Homo sapiens* pertama di Asia
            E: "Meganthropus Paleojavanicus"
        },
        answer: ["B", "D"],
        info: "Homo Soloensis dan Homo Wajakensis adalah jenis Homo yang ditemukan di Indonesia. Keduanya memiliki ciri fisik (seperti volume otak yang lebih besar) yang dianggap lebih maju atau 'modern' daripada Pithecanthropus, terutama Homo Wajakensis yang digolongkan sebagai *Homo sapiens* awal."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "**Pithecanthropus Erectus** (Manusia Kera Berjalan Tegak) ditemukan oleh Eugene Dubois. Temuan fosil tulang paha utuh pada spesies ini dianggap sebagai bukti kunci kemampuan berjalan tegak (bipedalism). Mengapa fosil tulang paha lebih meyakinkan daripada tempurung kepala dalam membuktikan cara berjalan tegak?",
        type: "radio", // Soal Analisis
        options: {
            A: "Tulang paha adalah bagian tubuh yang lebih mudah ditemukan dalam keadaan utuh.",
            B: "Tempurung kepala hanya menunjukkan kapasitas otak, bukan cara berjalan.",
            C: "**Struktur tulang paha** mencerminkan adaptasi untuk menopang berat badan dalam posisi vertikal dan **perlekatan otot** yang sesuai untuk langkah tegak.", // Correct
            D: "Hanya fosil tulang paha yang ditemukan di lapisan tanah yang sama.",
            E: "Tulang paha memiliki usia geologis yang lebih akurat daripada tempurung kepala."
        },
        answer: "C",
        info: "Tulang paha, terutama bentuknya dan sudut persendian dengan lutut dan panggul, secara langsung menunjukkan apakah individu tersebut terbiasa berjalan tegak (bipedal). Fosil tulang paha yang mendekati bentuk manusia modern memberikan bukti kuat bipedalisme, yang diabadikan dalam nama *Erectus* (tegak)."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Fosil **Homo floresiensis** ('Manusia Hobbit') dicirikan oleh ukuran tubuhnya yang sangat mungil (tinggi ~100 cm). Fenomena pengecilan ukuran tubuh pada spesies pulau ini dikenal sebagai *Island Dwarfism*. Prinsip dasar apa yang menjelaskan terjadinya fenomena ini?",
        type: "radio", // Soal Analisis Konsep
        options: {
            A: "Kekurangan asupan vitamin pada makanan.",
            B: "Perkawinan silang dengan spesies kera.",
            C: "**Adaptasi evolusioner** terhadap **keterbatasan sumber daya** dan tidak adanya predator besar di lingkungan pulau.", // Correct
            D: "Efek radiasi kosmik di wilayah Flores.",
            E: "Penggunaan alat-alat batu yang terlalu berat."
        },
        answer: "C",
        info: "*Island Dwarfism* adalah adaptasi evolusioner yang umum terjadi di lingkungan pulau. Ukuran tubuh yang lebih kecil memerlukan lebih sedikit sumber daya makanan, meningkatkan peluang bertahan hidup di lingkungan dengan sumber daya yang terbatas."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Manakah *dua* ciri fisik berikut yang paling utama dimiliki oleh **Meganthropus Paleojavanicus**?",
        type: "checkbox", // Ciri Fisik
        options: {
            A: "Volume otak yang sangat besar (~1630 cc)",
            B: "**Rahang dan otot kunyah yang sangat besar dan kuat**", // Correct
            C: "Tinggi badan rata-rata 165-180 cm",
            D: "**Tulang pipi tebal dan tonjolan kening yang mencolok**", // Correct
            E: "Tidak memiliki tulang kening tebal dan hidung yang mancung"
        },
        answer: ["B", "D"],
        info: "Meganthropus dicirikan oleh struktur wajah yang kekar dengan tulang rahang, gigi, dan otot kunyah yang sangat besar dan kuat, serta tulang pipi dan kening yang tebal dan menonjol."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Penemuan **Homo Wajakensis** digolongkan sebagai jenis *Homo sapiens* pertama di Asia. Mengapa klasifikasi ke dalam *Homo sapiens* dianggap penting dalam konteks evolusi manusia purba di Indonesia?",
        type: "radio", // Soal Analisis/Konsep
        options: {
            A: "Karena membuktikan bahwa semua manusia purba di Indonesia berevolusi dari *Meganthropus*.",
            B: "Karena *Homo sapiens* adalah jenis yang paling primitif di antara semua kelompok Homo.",
            C: "Karena mengindikasikan adanya **kemunculan manusia modern** (atau mendekati modern) di Asia pada periode geologis yang lebih tua.", // Correct
            D: "Karena *Homo sapiens* tidak pernah berpindah tempat (non-nomaden).",
            E: "Karena fosilnya ditemukan di situs yang jauh dari pulau Jawa."
        },
        answer: "C",
        info: "Klasifikasi *Homo Wajakensis* sebagai *Homo sapiens* awal menunjukkan transisi penting menuju manusia modern di wilayah Asia/Indonesia, menandai perkembangan kapasitas otak dan ciri fisik yang lebih maju."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Siapakah penemu fosil **Pithecanthropus Erectus** (Manusia Jawa) yang awalnya diklaim sebagai 'makhluk peralihan' (*missing link*) antara kera dan manusia?",
        type: "radio", // Soal Fakta Tokoh
        options: {
            A: "G.H.R Von Koenigswald",
            B: "B.D. van Rietschoten",
            C: "**Eugene Dubois**", // Correct
            D: "Peter Brown dan Mike J. Morwood",
            E: "Willem Frederik Florus Oppenoorth"
        },
        answer: "C",
        info: "*Pithecanthropus Erectus* ditemukan oleh Eugene Dubois di Trinil pada tahun 1891."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Fosil **Homo Soloensis** diperkirakan sebagai evolusi lanjutan dari kelompok **Pithecanthropus/Homo Erectus** di Jawa. Ciri-ciri apa yang mendukung kesimpulan bahwa *H. Soloensis* merupakan bentuk transisi antara *H. Erectus* dan *H. Sapiens*?",
        type: "radio", // Soal Analisis Hubungan Evolusi
        options: {
            A: "Memiliki tinggi badan yang jauh lebih pendek dari *H. Erectus*.",
            B: "**Volume otak lebih besar dan pengurangan ketebalan otot tengkuk/tulang kening**.", // Correct
            C: "Mereka masih memiliki rahang yang sangat besar seperti *Meganthropus*.",
            D: "Mampu membuat lukisan dinding gua seperti manusia modern.",
            E: "Ditemukan alat-alat logam di sekitar fosilnya."
        },
        answer: "B",
        info: "Peningkatan volume otak (1000-1300 cc) dan penyusutan otot tengkuk pada *Homo Soloensis* adalah ciri yang lebih maju daripada *Homo Erectus*, menunjukkan tahap transisi menuju *Homo Sapiens*."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Dalam kajian sejarah dan ilmu pengetahuan, ada perbedaan antara Fakta, Opini, dan Teori. Apa definisi yang paling tepat dari **Teori** dalam konteks ini?",
        type: "radio", // Soal Konsep
        options: {
            A: "Sebuah data tunggal yang belum dikaji oleh ilmuwan.",
            B: "Pendapat yang bersifat subjektif dan didasarkan pada perasaan.",
            C: "Sesuatu yang dapat dibuktikan kebenarannya dengan bukti konkret tunggal (misalnya, fosil).",
            D: "Sebuah **penjelasan atau model sistematis** yang dibangun dari hipotesis teruji, fakta, dan inferensi yang didukung oleh **banyak bukti**.", // Correct
            E: "Keyakinan yang bersifat mutlak dan tidak bisa diganggu gugat."
        },
        answer: "D",
        info: "Teori adalah penjelasan komprehensif yang telah teruji, didukung oleh sejumlah besar bukti dan pengamatan yang diverifikasi (misalnya: Teori Evolusi). Fakta adalah data yang terverifikasi."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Manakah *dua* ciri fisik berikut yang secara signifikan membedakan **Homo Soloensis** dari pendahulunya, Pithecanthropus?",
        type: "checkbox", // Soal Analisis Perbandingan
        options: {
            A: "**Volume otak yang lebih besar** (1.000 - 1.300 cc, mendekati Homo sapiens)", // Correct
            B: "Memiliki dagu yang jelas (seperti manusia modern)",
            C: "**Otot-otot tengkuk mengalami penyusutan** (tengkorak lebih bulat)", // Correct
            D: "Memiliki tulang kening tebal dan menonjol yang lebih kuat dari Pithecanthropus",
            E: "Tinggi badan yang pendek (100 cm)"
        },
        answer: ["A", "C"],
        info: "Perbedaan utama *Homo Soloensis* (yang lebih maju) dari Pithecanthropus terletak pada volume otak yang meningkat dan penyusutan otot tengkuk, yang menghasilkan bentuk kepala yang lebih tegak dan bulat."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Fosil manusia purba tidak selalu ditemukan utuh. Apa tantangan metodologis utama bagi para sejarawan/arkeolog ketika hanya menemukan fragmen fosil (misalnya, hanya rahang atau tulang paha)?",
        type: "radio", // Soal Analisis Metodologi
        options: {
            A: "Fosil fragmen tidak dapat ditentukan usianya.",
            B: "Fosil fragmen tidak dapat dipindahkan dari lokasi penemuan.",
            C: "**Kesulitan merekonstruksi penampilan lengkap, menentukan volume otak, dan mengklasifikasi spesies secara definitif**.", // Correct
            D: "Fragmen selalu menunjukkan bahwa spesies tersebut adalah pemakan daging.",
            E: "Fosil fragmen tidak dapat dianggap sebagai bukti ilmiah."
        },
        answer: "C",
        info: "Penemuan fragmen (pecahan) membuat rekonstruksi dan klasifikasi spesies menjadi interpretatif dan penuh tantangan, karena data fisik yang tersedia tidak lengkap untuk menentukan keseluruhan ciri-ciri."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Penemuan fosil **Homo floresiensis** ('Manusia Hobbit') terjadi pada tahun 2003 oleh tim gabungan Indonesia-Australia. Siapa *dua* penemu utama yang terlibat dalam penemuan tersebut?",
        type: "checkbox", // Soal Fakta Tokoh
        options: {
            A: "G.H.R Von Koenigswald",
            B: "Eugene Dubois",
            C: "**Peter Brown**", // Correct (Paleoantropolog Australia)
            D: "**Mike J. Morwood**", // Correct (Arkeolog Australia)
            E: "Willem Frederik Florus Oppenoorth"
        },
        answer: ["C", "D"],
        info: "Homo floresiensis ditemukan oleh tim yang dipimpin oleh Peter Brown (dari Australia) dan Mike J. Morwood (dari Australia), bekerja sama dengan peneliti Indonesia."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Menurut teori evolusi Darwin, proses yang menjelaskan terbentuknya jenis-jenis baru melalui adaptasi lingkungan disebut:",
        type: "radio", // Soal Konsep
        options: {
            A: "Absolutisme",
            B: "Fosil",
            C: "**Seleksi Alam**", // Correct
            D: "Paleolithikum",
            E: "Opini"
        },
        answer: "C",
        info: "Teori evolusi Darwin dikaitkan dengan konsep Seleksi Alam, di mana organisme dengan sifat yang paling adaptif terhadap lingkungannya cenderung bertahan hidup dan bereproduksi, meneruskan sifat tersebut."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Ciri-ciri fisik yang dominan seperti 'Muka datar dan lebar', 'Tulang dahi tidak terlalu menonjol', dan **'Volume otak sekitar 1.630 cc'** adalah milik jenis manusia purba:",
        type: "radio", // Soal Analisis Ciri Fisik
        options: {
            A: "Meganthropus Paleojavanicus",
            B: "Pithecanthropus Erectus",
            C: "Homo floresiensis",
            D: "**Homo Wajakensis**", // Correct
            E: "Pithecanthropus Mojokertensis"
        },
        answer: "D",
        info: "Volume otak yang sangat besar (~1.630 cc) adalah ciri khas *Homo Wajakensis*, yang diklasifikasikan sebagai *Homo sapiens* awal dan ditemukan di Wajak, Tulungagung."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Mengapa **Pithecanthropus Erectus** oleh Eugene Dubois disebut sebagai *missing link* (makhluk peralihan) pada masanya?",
        type: "radio", // Soal Analisis Konsep Sejarah
        options: {
            A: "Karena ia tidak ditemukan di lokasi yang seharusnya.",
            B: "**Karena ia menunjukkan ciri-ciri gabungan antara kera (tengkorak primitif) dan manusia (tulang paha tegak)**.", // Correct
            C: "Karena ia memiliki volume otak yang jauh lebih besar dari manusia modern.",
            D: "Karena ia adalah manusia purba pertama yang menggunakan api.",
            E: "Karena fosilnya ditemukan sangat utuh dan lengkap."
        },
        answer: "B",
        info: "*Missing link* adalah istilah lama untuk fosil yang menunjukkan ciri-ciri transisi antara dua kelompok utama (misalnya, kera dan manusia), di mana *Pithecanthropus* memiliki tempurung kera tetapi postur manusia tegak."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Jenis manusia purba di Jawa pada periode Paleolitikum Bawah (Awal) diyakini menggunakan alat-alat dari batu yang masih sangat kasar, seperti **Kapak Perimbas** (chopper). Budaya ini dikenal dengan istilah:",
        type: "radio", // Soal Fakta Budaya
        options: {
            A: "Budaya Pacitan", // Correct
            B: "Budaya Ngandong",
            C: "Budaya Paleometalik",
            D: "Budaya Sampung",
            E: "Budaya Neolitikum"
        },
        answer: "A",
        info: "Budaya Pacitan (seperti Kapak Perimbas) dikaitkan dengan penggunaan alat-alat batu yang kasar oleh kelompok Pithecanthropus/Homo Erectus pada masa Paleolitikum awal (Bawah)."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Manakah *dua* penemu yang terlibat dalam penemuan fosil **Homo Soloensis** di Ngandong, tepi Bengawan Solo?",
        type: "checkbox", // Soal Fakta Tokoh
        options: {
            A: "**G.H.R Von Koenigswald**", // Correct
            B: "Eugene Dubois",
            C: "B.D. van Rietschoten",
            D: "**Willem Frederik Florus Oppenoorth**", // Correct
            E: "Peter Brown"
        },
        answer: ["A", "D"],
        info: "Fosil Homo Soloensis ditemukan dari penggalian yang dilakukan oleh Willem Frederik Florus Oppenoorth, Carel ter Haar, dan G. H. R. von Koenigswald."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "**Homo Erectus** adalah nama taksonomi yang saat ini banyak digunakan untuk menggantikan nama lama *Pithecanthropus Erectus*. Apa alasan utama perubahan klasifikasi ini dalam ilmu paleoantropologi?",
        type: "radio", // Soal Analisis Klasifikasi
        options: {
            A: "Karena *Homo Erectus* tidak berjalan tegak.",
            B: "Karena fosil *Pithecanthropus* tidak ditemukan di luar Indonesia.",
            C: "Untuk menyelaraskan dengan temuan fosil global, di mana *Pithecanthropus* menunjukkan **ciri fisik dan perilaku yang sebanding dengan spesies *Homo Erectus*** di seluruh dunia.", // Correct
            D: "Karena volume otak *Pithecanthropus* ternyata lebih kecil dari yang diperkirakan.",
            E: "Karena *Homo Erectus* adalah pembuat alat-alat logam."
        },
        answer: "C",
        info: "Klasifikasi *Pithecanthropus* diubah menjadi *Homo Erectus* untuk mengakui kesamaan signifikan dalam ciri-ciri fisik (seperti tengkorak rendah, tulang kening tebal, volume otak ~750-1200 cc) dan teknologi dengan fosil-fosil sejenis yang ditemukan di Afrika dan Tiongkok."
    },
    //------------------------------------------------------------------------------------------------------
    {
        question: "Jelaskan *tiga* ciri fisik utama dari **Homo floresiensis** yang mendukung hipotesis *Island Dwarfism*?",
        type: "checkbox", // Soal Analisis/Ciri Fisik
        options: {
            A: "**Tinggi badan sangat pendek** (sekitar 100 cm)", // Correct
            B: "**Volume otak sangat kecil** (sekitar 380 cc, seukuran simpanse)", // Correct
            C: "**Tidak memiliki dagu** (primitif), tetapi gigi kecil", // Correct
            D: "Tinggi badan antara 165-180 cm",
            E: "Rahang dan gigi sangat besar"
        },
        answer: ["A", "B", "C"],
        info: "Tinggi badan yang mungil, volume otak yang kecil, dan ciri primitif lain (seperti tidak memiliki dagu) mendukung hipotesis bahwa *Homo floresiensis* berevolusi menjadi bentuk yang lebih kecil karena keterbatasan sumber daya di lingkungan pulau (Flores)."
    }
];

let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);
// Variabel untuk menyimpan data peserta (BARU)
let participantData = {};

// Variabel elemen DOM (HARUS ADA di index.html)
const userInfoForm = document.getElementById('user-info-form'); 
const startQuizBtn = document.getElementById('start-quiz-btn'); 
const quizArea = document.getElementById('quiz-area');
const resultsArea = document.getElementById('results-area');
const navigationButtons = document.getElementById('navigation-buttons'); 
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const printBtn = document.getElementById('print-btn');
const participantInfoDiv = document.getElementById('participant-info');

const answerMap = ['A', 'B', 'C', 'D', 'E'];

// --- Utility Functions ---

function displayQuestion() {
    const q = questions[currentQuestionIndex];
    quizArea.innerHTML = `
        <div class="question-card">
            <h3>Soal ${currentQuestionIndex + 1} / ${questions.length}</h3>
            <p><strong>${q.question}</strong></p>
            <div class="options" id="options-${currentQuestionIndex}">
                ${Object.keys(q.options).map((key, index) => {
                    const id = `q${currentQuestionIndex}-${key}`;
                    const type = q.type === 'radio' ? 'radio' : 'checkbox';
                    const name = q.type === 'radio' ? `q${currentQuestionIndex}` : id;
                    const value = key;

                    let checked = '';
                    if (userAnswers[currentQuestionIndex] !== null) {
                        if (q.type === 'radio' && userAnswers[currentQuestionIndex] === value) {
                            checked = 'checked';
                        } else if (q.type === 'checkbox' && Array.isArray(userAnswers[currentQuestionIndex]) && userAnswers[currentQuestionIndex].includes(value)) {
                            checked = 'checked';
                        }
                    }

                    return `
                        <label for="${id}">
                            <input type="${type}" id="${id}" name="${name}" value="${value}" ${checked}>
                            <strong>${key}.</strong> ${q.options[key]}
                        </label>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    document.querySelectorAll(`#options-${currentQuestionIndex} input`).forEach(input => {
        input.addEventListener('change', saveAnswer);
    });

    updateNavigationButtons();
}

function saveAnswer() {
    const q = questions[currentQuestionIndex];
    const inputs = document.querySelectorAll(`#options-${currentQuestionIndex} input:checked`);

    if (q.type === 'radio') {
        userAnswers[currentQuestionIndex] = inputs.length > 0 ? inputs[0].value : null;
    } else if (q.type === 'checkbox') {
        userAnswers[currentQuestionIndex] = Array.from(inputs).map(input => input.value);
    }
}

function updateNavigationButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.style.display = currentQuestionIndex < questions.length - 1 ? 'inline-block' : 'none';
    submitBtn.style.display = currentQuestionIndex === questions.length - 1 ? 'inline-block' : 'none';
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

function calculateScore() {
    let score = 0;
    let detailedResultsHTML = '';

    // Tampilkan informasi peserta di area hasil
    participantInfoDiv.innerHTML = `
        <p><strong>Nama:</strong> ${participantData.nama}</p>
        <p><strong>Kelas:</strong> ${participantData.kelas}</p>
        <p><strong>Asal Sekolah:</strong> ${participantData.sekolah}</p>
    `;

    questions.forEach((q, index) => {
        const userAnswer = userAnswers[index];
        let isCorrect = false;
        let correctAnswersText;

        if (q.type === 'radio') {
            isCorrect = userAnswer === q.answer;
            correctAnswersText = `${q.answer}. ${q.options[q.answer]}`;
        } else if (q.type === 'checkbox') {
            const sortedUser = Array.isArray(userAnswer) ? userAnswer.sort() : [];
            const sortedCorrect = Array.isArray(q.answer) ? q.answer.sort() : []; // Pastikan q.answer adalah array
            isCorrect = sortedUser.length === sortedCorrect.length &&
                        sortedUser.every((val, i) => val === sortedCorrect[i]);
            correctAnswersText = sortedCorrect.map(ansKey => `${ansKey}. ${q.options[ansKey]}`).join('; ');
        }

        if (isCorrect) {
            score++;
        }

        const statusClass = isCorrect ? 'correct' : 'incorrect';
        const userAnswerDisplay = Array.isArray(userAnswer) ? (userAnswer.length > 0 ? userAnswer.join(', ') : 'Tidak Dijawab') : (userAnswer || 'Tidak Dijawab');
        const questionText = q.question.length > 100 ? q.question.substring(0, 100) + '...' : q.question;

        detailedResultsHTML += `
            <div class="result-item ${statusClass}">
                <p><strong>Soal ${index + 1}:</strong> ${questionText}</p>
                <p>Status: <strong>${isCorrect ? 'BENAR' : 'SALAH'}</strong></p>
                <p>Jawaban Anda: ${userAnswerDisplay}</p>
                <p class="correct-answer-text">Jawaban Benar: ${correctAnswersText}</p>
                <p>Keterangan: ${q.info}</p>
            </div>
        `;
    });

    document.getElementById('final-score').textContent = score;
    document.getElementById('detailed-results').innerHTML = detailedResultsHTML;

    quizArea.style.display = 'none';
    navigationButtons.style.display = 'none';
    resultsArea.style.display = 'block';
}

function printResults() {
    // Memberi judul pada hasil cetak/PDF
    const originalTitle = document.title;
    document.title = `Hasil Kuis ${participantData.nama} - ${participantData.kelas}`;
    window.print();
    document.title = originalTitle; 
}

// --- FUNGSI BARU UNTUK MEMULAI KUIS ---
function startQuiz() {
    const nama = document.getElementById('nama').value.trim();
    const kelas = document.getElementById('kelas').value.trim();
    const sekolah = document.getElementById('sekolah').value.trim();

    if (nama === '' || kelas === '' || sekolah === '') {
        alert('Mohon lengkapi semua data diri sebelum memulai kuis!');
        return;
    }

    // Simpan data
    participantData = { nama, kelas, sekolah };

    // Sembunyikan form dan tampilkan kuis
    userInfoForm.style.display = 'none';
    quizArea.style.display = 'block';
    navigationButtons.style.display = 'block';
    
    // Mulai menampilkan soal pertama
    displayQuestion();
}


// --- Event Listeners ---

prevBtn.addEventListener('click', prevQuestion);
nextBtn.addEventListener('click', nextQuestion);
submitBtn.addEventListener('click', calculateScore);
printBtn.addEventListener('click', printResults);
startQuizBtn.addEventListener('click', startQuiz);