// ===============================
// TEGIFOKUS
// SCRIPT FINAL
// ===============================

// Menyembunyikan halaman
document.getElementById("tentang").style.display = "none";
document.getElementById("menu").style.display = "none";
document.getElementById("pomodoro").style.display = "none";
document.getElementById("quote").style.display = "none";
document.getElementById("asesmen").style.display = "none";
document.getElementById("mindfulness").style.display="none";
document.getElementById("musik").style.display = "none";
document.getElementById("tips").style.display="none";

function sembunyikanSemua(){

    document.querySelector(".hero").style.display = "none";

    document.getElementById("tentang").style.display = "none";

    document.getElementById("menu").style.display = "none";

    document.getElementById("pomodoro").style.display = "none";

    document.getElementById("quote").style.display = "none";

    document.getElementById("asesmen").style.display = "none";

    document.getElementById("mindfulness").style.display="none";

    document.getElementById("musik").style.display = "none";

    document.getElementById("tips").style.display="none";
}

if(document.getElementById("pomodoro")){
    document.getElementById("pomodoro").style.display = "none";
}

// ===============================
// HERO
// ===============================

function mulaiWebsite(){

    sembunyikanSemua();

    document.getElementById("tentang").style.display = "block";

}

// ===============================
// MENU
// ===============================

function bukaFitur(){

    sembunyikanSemua();

    document.getElementById("menu").style.display = "block";

}

// ===============================
// POMODORO
// ===============================

const lingkaran=document.querySelector(".progress");
const total=691;

const WAKTU_BELAJAR=25*60;
const WAKTU_ISTIRAHAT=5*60;

let waktu=WAKTU_BELAJAR;
let timer=null;
let mode="belajar";

// ===============================

function bukaPomodoro(){

    sembunyikanSemua();

    document.getElementById("pomodoro").style.display="block";

}

// ===============================

function updateTimer(){

    let menit=Math.floor(waktu/60);
    let detik=waktu%60;

    document.getElementById("waktu").innerHTML=
    String(menit).padStart(2,"0")+":"+
    String(detik).padStart(2,"0");

    let persen;

    if(mode=="belajar"){
        persen=waktu/WAKTU_BELAJAR;
    }else{
        persen=waktu/WAKTU_ISTIRAHAT;
    }

    lingkaran.style.strokeDashoffset=
    total-(total*persen);

}

// ===============================

function bunyiAlarm(){

    const alarm=document.getElementById("alarm");

    alarm.pause();
    alarm.currentTime=0;

    alarm.play().catch(function(err){
        console.log(err);
    });

}

// ===============================

function mulaiTimer(){

    clearInterval(timer);

    timer=setInterval(function(){

        if(waktu>0){

            waktu--;
            updateTimer();

        }else{

            clearInterval(timer);

            bunyiAlarm();

            if(mode=="belajar"){

                mode="istirahat";
                waktu=WAKTU_ISTIRAHAT;

                document.getElementById("status").innerHTML=
                "🧘 Mode Istirahat<br>Tarik napas, minum TegiFokus, lalu rileks selama 5 menit.";

                setTimeout(function(){

                    alert("🎉 Belajar selesai!\nSekarang waktunya istirahat 5 menit.");

                    updateTimer();

                    mulaiTimer();

                },300);

            }else{

                mode="belajar";
                waktu=WAKTU_BELAJAR;

                document.getElementById("status").innerHTML=
                "📚 Mode Belajar<br>Yuk lanjut belajar lagi!";

                setTimeout(function(){

                    alert("💪 Istirahat selesai!\nSaatnya kembali belajar.");

                    updateTimer();

                    mulaiTimer();

                },300);

            }

        }

    },1000);

}

// ===============================

function pauseTimer(){

    clearInterval(timer);

}

// ===============================

function resetTimer(){

    clearInterval(timer);

    mode="belajar";

    waktu=WAKTU_BELAJAR;

    document.getElementById("status").innerHTML=
    "📚 Mode Belajar<br>Siap untuk mulai belajar?";

    updateTimer();

}

// ===============================

updateTimer();
// ==========================
// FITUR SEMANGAT HARI INI
// ==========================

const daftarQuote = {

belajar:[
"Sedikit demi sedikit, tugas yang besar akan selesai.",
"Belajar hari ini adalah investasi untuk masa depanmu.",
"Fokus selama 25 menit lebih baik daripada menunda seharian.",
"Tidak apa-apa lambat, yang penting terus maju.",
"Kamu lebih hebat daripada rasa malasmu."
],

skripsi:[
"Satu paragraf hari ini lebih baik daripada tidak sama sekali.",
"Skripsi selesai karena dikerjakan, bukan dipikirkan.",
"Jangan menyerah. Halaman terakhir semakin dekat.",
"Sedikit revisi tetaplah kemajuan.",
"Semangat, gelarmu sudah menunggu."
],

lelah:[
"Istirahat bukan berarti menyerah.",
"Tubuhmu juga butuh dihargai.",
"Tarik napas perlahan, lalu lanjutkan ketika siap.",
"Kamu boleh lelah, tetapi jangan berhenti selamanya.",
"Besok selalu memberi kesempatan baru."
],

stres:[
"Kamu tidak sendirian.",
"Tarik napas, semuanya akan berlalu.",
"Satu masalah tidak menentukan seluruh hidupmu.",
"Kamu lebih kuat daripada yang kamu kira.",
"Tidak apa-apa meminta bantuan."
],

semangat:[
"Hari ini adalah kesempatan baru.",
"Kamu pasti bisa.",
"Terus melangkah sedikit demi sedikit.",
"Percaya pada dirimu sendiri.",
"Mimpi besar dimulai dari langkah kecil."
],

selflove:[
"Kamu berharga apa adanya.",
"Jangan lupa menghargai dirimu sendiri.",
"Progres kecil tetaplah progres.",
"Kamu pantas bahagia.",
"Berterima kasihlah pada dirimu yang sudah bertahan sampai hari ini."
]

};

let kategoriSekarang = "";

function bukaQuote(){

document.getElementById("menu").style.display="none";
document.getElementById("quote").style.display="block";

}

function tampilQuote(kategori){

    kategoriSekarang = kategori;

    quoteBaru();

    const box = document.querySelector(".quote-box");

    box.classList.remove("muncul");

    setTimeout(function(){

        box.classList.add("muncul");

    },50);

    box.scrollIntoView({

        behavior:"smooth",

        block:"center"

    });

}

function quoteBaru(){

let data = daftarQuote[kategoriSekarang];

if(!data) return;

let random = Math.floor(Math.random()*data.length);

document.getElementById("judulQuote").innerHTML =
kategoriSekarang.toUpperCase();

document.getElementById("quoteText").innerHTML =
data[random];

}
// ===============================
// NAVIGASI
// ===============================

function kembaliKeHero(){

    document.getElementById("tentang").style.display="none";

    document.querySelector(".hero").style.display="block";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}

function kembaliKeTentang(){

    document.getElementById("menu").style.display="none";

    document.getElementById("tentang").style.display="block";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}

function kembaliKeMenu(){

    clearInterval(timer);

    resetTimer();

    resetMindfulness();

    sembunyikanSemua();

    document.getElementById("menu").style.display =
    "block";

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}
// ===========================
// BUKA ASESMEN
// ===========================

function bukaAsesmen(){

    sembunyikanSemua();

    document.getElementById("asesmen").style.display = "block";
nomor = 0;
skor = 0;
document.getElementById("progress").style.width = "0%";
document.getElementById("pertanyaan").innerHTML = pertanyaan[0];

document.getElementById("nomorSoal").innerHTML = "Pertanyaan 0/10";
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}
// ===========================
// ASESMEN
// ===========================

const pertanyaan = [

"Selama 7 hari terakhir, seberapa sering kamu merasa sulit berkonsentrasi saat belajar atau bekerja?",

"Selama 7 hari terakhir, seberapa sering kamu merasa sulit tidur karena banyak pikiran?",

"Selama 7 hari terakhir, seberapa sering kamu merasa cemas menghadapi tugas atau ujian?",

"Selama 7 hari terakhir, seberapa sering kamu merasa mudah lelah meskipun aktivitas tidak terlalu berat?",

"Selama 7 hari terakhir, seberapa sering kamu merasa kehilangan semangat belajar?",

"Selama 7 hari terakhir, seberapa sering kamu merasa kewalahan dengan banyaknya tugas?",

"Selama 7 hari terakhir, seberapa sering kamu merasa sulit menikmati waktu istirahat?",

"Selama 7 hari terakhir, seberapa sering kamu merasa mudah marah atau tersinggung?",

"Selama 7 hari terakhir, seberapa sering kamu merasa sulit merasa tenang?",

"Selama 7 hari terakhir, seberapa sering kamu merasa membutuhkan waktu untuk menenangkan diri?"
];

let nomor = 0;
let skor = 0;

function jawab(nilai){

    skor += nilai;

    // Progress berdasarkan jumlah soal yang sudah dijawab
    document.getElementById("progress").style.width =
    ((nomor + 1) * 10) + "%";

    nomor++;

    if(nomor < pertanyaan.length){

        document.getElementById("pertanyaan").innerHTML =
        pertanyaan[nomor];

        document.getElementById("nomorSoal").innerHTML =
        "Pertanyaan " + nomor + "/10";

    }else{

    document.getElementById("progress").style.width = "100%";
    document.getElementById("nomorSoal").innerHTML =
"Pertanyaan 10/10";
 
setTimeout(function(){

    hasilAsesmen();

},800);

}
}
function hasilAsesmen(){

    let hasil = "";
    let deskripsi = "";
    let rekomendasi = "";

    if(skor <= 13){

        hasil = "🟢 Tingkat Stres Rendah";

        deskripsi = "Kondisimu terlihat cukup baik dan mampu mengelola tekanan dengan positif.";

        rekomendasi = "Kami menyarankan menggunakan fitur Pomodoro Timer agar fokusmu tetap terjaga.";

    }

    else if(skor <= 26){

        hasil = "🟡 Tingkat Stres Sedang";

        deskripsi = "Kamu mulai mengalami tekanan selama beberapa hari terakhir.";

        rekomendasi = "Kami menyarankan mencoba fitur Mindfulness selama 3 menit dan mendengarkan Musik Relaksasi sebelum kembali beraktivitas.";

    }

    else{

        hasil = "🔴 Tingkat Stres Tinggi";

        deskripsi = "Hasil asesmen menunjukkan bahwa kamu sedang mengalami tingkat stres yang cukup tinggi.";

        rekomendasi = "Kami menyarankan mencoba fitur Mindfulness selama 3 menit, Musik Relaksasi, dan Quote Penyemangat sebelum melanjutkan aktivitasmu.";

    }

    alert(
        hasil +
        "\n\n" +
        deskripsi +
        "\n\n" +
        rekomendasi
    );
}    
// ===============================
// MINDFULNESS
// ===============================

let intervalMindfulness = null;

function bukaMindfulness(){

    sembunyikanSemua();

    resetMindfulness();

    document.getElementById("mindfulness").style.display = "block";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}

function resetMindfulness(){

    clearInterval(intervalMindfulness);

    intervalMindfulness = null;

    document.getElementById("teksMindfulness").innerHTML =
    "Mari kita tenangkan pikiran sejenak.";

    document.getElementById("hitungan").innerHTML = "";

    document.getElementById("btnMulai").style.display =
    "inline-block";

}

function mulaiMindfulness(){

    clearInterval(intervalMindfulness);

    document.getElementById("btnMulai").style.display = "none";

    const tahap = [

        {teks:"🌬 Tarik napas perlahan...", waktu:3},

        {teks:"😌 Tahan napas...", waktu:4},

        {teks:"💨 Hembuskan perlahan...", waktu:6}

    ];

    let index = 0;
    let hitung = tahap[0].waktu;

    let siklus = 1;
    const maksimalSiklus = 3;

    document.getElementById("teksMindfulness").innerHTML =
    tahap[0].teks;

    document.getElementById("hitungan").innerHTML =
    hitung;

    intervalMindfulness = setInterval(function(){

        hitung--;

        if(hitung > 0){

            document.getElementById("hitungan").innerHTML =
            hitung;

        }

        else{

            index++;

            if(index < tahap.length){

                hitung = tahap[index].waktu;

                document.getElementById("teksMindfulness").innerHTML =
                tahap[index].teks;

                document.getElementById("hitungan").innerHTML =
                hitung;

            }

            else{

                siklus++;

                if(siklus <= maksimalSiklus){

                    index = 0;

                    hitung = tahap[0].waktu;

                    document.getElementById("teksMindfulness").innerHTML =
                    tahap[0].teks;

                    document.getElementById("hitungan").innerHTML =
                    hitung;

                }

                else{

                    clearInterval(intervalMindfulness);

                    intervalMindfulness = null;

                    document.getElementById("teksMindfulness").innerHTML =
                    "✨ Latihan selesai.<br><br>Terima kasih sudah meluangkan waktu untuk menenangkan pikiranmu. Semoga setelah sesi ini kamu merasa lebih rileks, fokus, dan siap melanjutkan aktivitasmu. 💚";

                    document.getElementById("hitungan").innerHTML = "";

                    document.getElementById("btnMulai").style.display =
                    "inline-block";

                }

            }

        }

    },1000);
    
}

function bukaMusik(){

    sembunyikanSemua();

    document.getElementById("musik").style.display="block";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

} 
// ===============================
// MUSIK RELAKSASI
// ===============================

const player = document.getElementById("player");

function putarMusik(file, judul){

    document.getElementById("nowPlaying").style.display = "block";

    document.getElementById("laguAktif").innerHTML = judul;

    player.pause();

    player.src = file;

    player.load();

    player.play().catch(err => console.log(err));

}
// ===============================
// TIPS MANAJEMEN STRES
// ===============================

function bukaTips(){

    sembunyikanSemua();

    document.getElementById("tips").style.display = "block";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}