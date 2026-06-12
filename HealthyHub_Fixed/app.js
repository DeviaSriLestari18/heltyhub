
/* ════════════════════════════════════════
   TRANSLATIONS
════════════════════════════════════════ */
const T = {
  id: {
    'nav.home':'Beranda','nav.bmi':'Kalkulator BMI','nav.workout':'Olahraga','nav.meal':'Rencana Makan',
    'nav.cta':'Mulai Sekarang','nav.recalc':'Hitung Ulang','nav.update':'Perbarui Data',
    'home.eyebrow':'Platform Kesehatan Personal',
    'home.title':'Wujudkan<br><em>Tubuh Impian</em><br>Lewat HeltyHub',
    'home.desc':'Analisa berat badan ideal, atur porsi makan, dan dapatkan panduan olahraga personal dalam satu klik. Cara cerdas raih tubuh impianmu.',
    'home.btn1':'Mulai Sekarang','home.btn2':'Cara Kerja',
    'fc.bmi':'📊 Skor BMI','fc.bmiSub':'Normal — Ideal ✓',
    'fc.workout':'🔥 Olahraga','fc.workoutVal':'Kardio 30 menit','fc.workoutSub':'~280 kal terbakar',
    'fc.meal':'🥗 Makan Hari Ini','fc.meal1':'Oat dengan Buah','fc.meal2':'Ayam Panggang','fc.meal3':'Salad Sayur',
    'how.badge':'Cara Kerja','how.title':'Tiga Langkah Mudah',
    'how.sub':'Dari analisis hingga aksi, semuanya terhubung dan personal untukmu.',
    'how.step1Num':'01 — Analisis','how.step1Title':'Ukur Kondisi Tubuh',
    'how.step1Desc':'Masukkan data tinggi, berat, dan aktivitasmu. Sistem kami menghitung BMI, berat ideal, dan kebutuhan kalori harianmu secara akurat.',
    'how.step2Num':'02 — Rencana','how.step2Title':'Dapat Rencana Personal',
    'how.step2Desc':'Berdasarkan hasil analisis, kamu mendapat rekomendasi olahraga dan rencana makan yang disesuaikan khusus dengan kondisi dan tujuanmu.',
    'how.step3Num':'03 — Aksi','how.step3Title':'Mulai & Raih Tujuan',
    'how.step3Desc':'Ikuti panduan olahraga dan pola makan yang sudah disiapkan. Pantau perkembangan dan raih tubuh impianmu secara konsisten.',
    'feat.badge':'Fitur Utama','feat.title':'Semua Dalam Satu Platform',
    'feat.f1Title':'Kalkulator BMI & Berat Badan Cerdas',
    'feat.f1Desc':'Tidak sekadar menghitung berat badan ideal, tapi juga menganalisis komposisi tubuh secara mendalam untuk bantu tentukan target yang realistis.',
    'feat.f1Cta':'Coba Sekarang',
    'feat.f2Title':'Rencana Olahraga Personal',
    'feat.f2Desc':'Dapatkan rekomendasi aktivitas fisik yang sesuai profil, kebugaran, dan tujuanmu. Mulai dari kardio hingga beban, dirancang efektif membakar kalori.',
    'feat.f2Cta':'Lihat Olahraga',
    'feat.f3Title':'Rekomendasi Menu Makan Khusus',
    'feat.f3Desc':'Atur pola makan dengan rekomendasi menu sehat bergizi seimbang. Resep praktis yang dirancang khusus untuk mendukung transformasi tubuhmu.',
    'feat.f3Cta':'Lihat Rencana Makan',
    'cta.badge':'Siap Memulai?','cta.title':'Tubuh Impianmu<br><em style="font-style:italic;color:var(--orange)">Dimulai Hari Ini</em>',
    'cta.sub':'Gratis, personal, dan langsung bisa dicoba. Tidak perlu daftar atau unduh aplikasi.',
    'cta.btn':'Analisis Tubuhku Sekarang',
    'footer.text':'Platform Kesehatan Personal · Dibuat dengan ❤️ untuk Indonesia',
    'bmi.badge':'⚖️ Kalkulator Cerdas','bmi.title':'Analisis BMI & Berat Badan',
    'bmi.sub':'Masukkan data dirimu untuk mendapatkan analisis komposisi tubuh yang akurat dan personal.',
    'bmi.nameLabel':'Nama (Opsional)','bmi.namePlaceholder':'Nama kamu...',
    'bmi.ageLabel':'Usia (tahun)','bmi.genderLabel':'Jenis Kelamin',
    'bmi.male':'👨 Pria','bmi.female':'👩 Wanita',
    'bmi.heightLabel':'Tinggi Badan (cm)','bmi.weightLabel':'Berat Badan (kg)',
    'bmi.activityLabel':'Tingkat Aktivitas Saat Ini',
    'bmi.act1':'🛋️ Sangat Santai','bmi.act2':'🚶 Ringan','bmi.act3':'🏃 Sedang','bmi.act4':'💪 Aktif',
    'bmi.error':'⚠️ Mohon isi tinggi dan berat badan terlebih dahulu.',
    'bmi.calcBtn':'⚡ Analisis Sekarang',
    'result.heading':'Hasil Analisis BMI',
    'result.scaleUnder':'Kurus\n<18.5','result.scaleNormal':'Normal\n18.5–24.9',
    'result.scaleOver':'Gemuk\n25–29.9','result.scaleObese':'Obesitas\n>30',
    'result.idealLabel':'Berat Ideal (kg)','result.calorieLabel':'Kalori Harian',
    'result.tipsTitle':'Rekomendasi Untuk Kamu',
    'result.goalTitle':'🎯 Apa Tujuan Utamamu?',
    'result.goalSub':'Sekarang kamu sudah tahu kondisi tubuhmu. Pilih tujuan agar rekomendasi olahraga & menu makan makin personal.',
    'result.goalLose':'📉 Turun Berat','result.goalGain':'📈 Naik Berat',
    'result.goalMaintain':'⚖️ Jaga Berat','result.goalHealthy':'💚 Hidup Sehat',
    'result.btnWorkout':'🏋️ Lihat Rencana Olahraga','result.btnMeal':'🥗 Lihat Rencana Makan',
    'result.btnRecalc':'🔄 Hitung Ulang',
    'result.catKurus':'😟 Kurus (Berat Kurang)','result.catNormal':'😊 Normal — Ideal',
    'result.catGemuk':'⚠️ Gemuk (Berat Berlebih)','result.catObese':'🚨 Obesitas',
    'result.diffExcess':'Kelebihan','result.diffLack':'Kekurangan','result.diffIdeal':'Sudah Ideal!',
    'result.tipsKurus':['Tingkatkan kalori 200–300 kkal/hari secara bertahap','Fokus latihan beban untuk membangun massa otot','Konsumsi protein tinggi: ayam, telur, tempe, tahu','Makan 5–6 kali sehari dengan porsi lebih kecil','Utamakan latihan kekuatan daripada kardio'],
    'result.tipsNormal':['Pertahankan pola makan seimbang dan bervariasi','Kombinasikan kardio dan latihan beban 3–4x/minggu','Jaga hidrasi minimal 2 liter air per hari','Istirahat cukup 7–8 jam per malam','Pantau berat secara rutin setiap minggu'],
    'result.tipsGemuk':['Kurangi kalori 300–500 kkal/hari dari kebutuhan','Perbanyak kardio: jalan cepat, bersepeda, renang','Kurangi makanan tinggi gula dan lemak jenuh','Perbanyak sayur, buah, dan protein rendah lemak','Catat asupan makan harian agar lebih sadar'],
    'result.tipsObese':['Konsultasi dokter atau ahli gizi sebelum program intensif','Mulai jalan kaki 20–30 menit per hari','Kurangi makanan olahan, cepat saji, dan minuman manis','Target realistis: turun 0,5–1 kg per minggu','Cari dukungan atau komunitas diet sehat'],
    'wo.badge':'🏋️ Rencana Personal','wo.title':'Rekomendasi Olahraga',
    'wo.sub':'Rekomendasi olahraga disesuaikan kondisi dan tujuanmu.',
    'wo.catAll':'Semua','wo.catBulk':'💪 Penambah Massa','wo.catMaint':'⚖️ Pemeliharaan',
    'wo.catBurn':'🔥 Pembakaran Lemak','wo.catBeginner':'🚶 Pemula',
    'wo.catCardio':'❤️ Kardio','wo.catStrength':'🏋️ Beban',
    'wo.bannerSub':'Olahraga sudah disesuaikan. Filter bisa kamu ubah kapan saja.',
    'wo.bannerBtn':'Perbarui','wo.sidebarTitle':'Pilih Olahraga',
    'wo.emptyTitle':'Pilih olahraga dari daftar kiri','wo.emptySub':'Klik salah satu untuk lihat detail & panduan lengkap',
    'wo.noData':'Tidak ada olahraga untuk kategori ini.',
    'wo.aboutLabel':'Tentang Latihan Ini','wo.howLabel':'Cara Melakukan','wo.levelLabel':'Tingkat:','wo.durationLabel':'Durasi',
    'wo.bmiBannerPrefix':'BMI',
    'meal.badge':'🥗 Rencana Nutrisi','meal.title':'Rekomendasi Menu Makan',
    'meal.sub':'Rekomendasi makanan sehat bergizi yang disesuaikan kebutuhan kalorimu.',
    'meal.bannerSub':'Rencana makan sudah disesuaikan kebutuhan harianmu.',
    'meal.bannerPrefix':'Target kalori harian:','meal.bannerGoal_turun':'menurunkan','meal.bannerGoal_naik':'menaikkan',
    'meal.bannerGoal_jaga':'menjaga','meal.bannerGoal_sehat':'menjaga','meal.bannerSuffix':'berat badan.',
    'meal.catAll':'Semua','meal.catBreakfast':'🌅 Sarapan','meal.catLunch':'☀️ Makan Siang',
    'meal.catDinner':'🌙 Makan Malam','meal.catSnack':'🍎 Camilan',
    'meal.catLowCal':'📉 Rendah Kalori','meal.catHighPro':'📈 Tinggi Protein',
    'meal.noData':'Tidak ada menu untuk kategori ini.',
  },
  en: {
    'nav.home':'Home','nav.bmi':'BMI Calculator','nav.workout':'Workout','nav.meal':'Meal Plan',
    'nav.cta':'Get Started','nav.recalc':'Recalculate','nav.update':'Update Data',
    'home.eyebrow':'Personal Health Platform',
    'home.title':'Achieve Your<br><em>Dream Body</em><br>With HeltyHub',
    'home.desc':'Analyze your ideal weight, plan your meals, and get a personalized workout guide in one click. The smart way to reach your body goals.',
    'home.btn1':'Get Started','home.btn2':'How It Works',
    'fc.bmi':'📊 BMI Score','fc.bmiSub':'Normal — Ideal ✓',
    'fc.workout':'🔥 Workout','fc.workoutVal':'Cardio 30 min','fc.workoutSub':'~280 cal burned',
    'fc.meal':'🥗 Today\'s Meals','fc.meal1':'Oats with Fruit','fc.meal2':'Grilled Chicken','fc.meal3':'Veggie Salad',
    'how.badge':'How It Works','how.title':'Three Simple Steps',
    'how.sub':'From analysis to action, everything is connected and personal to you.',
    'how.step1Num':'01 — Analyze','how.step1Title':'Measure Your Body',
    'how.step1Desc':'Enter your height, weight, and activity data. Our system calculates your BMI, ideal weight, and daily calorie needs accurately.',
    'how.step2Num':'02 — Plan','how.step2Title':'Get a Personal Plan',
    'how.step2Desc':'Based on the analysis, you get workout and meal plan recommendations tailored specifically to your condition and goals.',
    'how.step3Num':'03 — Act','how.step3Title':'Start & Reach Your Goals',
    'how.step3Desc':'Follow the prepared exercise and diet plan. Track your progress and consistently achieve your dream body.',
    'feat.badge':'Core Features','feat.title':'Everything in One Platform',
    'feat.f1Title':'Smart BMI & Weight Calculator',
    'feat.f1Desc':'Not just calculating ideal weight, but also deeply analyzing body composition to help set realistic targets.',
    'feat.f1Cta':'Try Now',
    'feat.f2Title':'Personalized Workout Plan',
    'feat.f2Desc':'Get physical activity recommendations suited to your profile, fitness level, and goals. From cardio to weights, designed to burn calories effectively.',
    'feat.f2Cta':'See Workouts',
    'feat.f3Title':'Tailored Meal Recommendations',
    'feat.f3Desc':'Manage your diet with healthy, nutritionally balanced menu recommendations. Practical recipes designed specifically to support your body transformation.',
    'feat.f3Cta':'See Meal Plan',
    'cta.badge':'Ready to Start?','cta.title':'Your Dream Body<br><em style="font-style:italic;color:var(--orange)">Starts Today</em>',
    'cta.sub':'Free, personal, and ready to try right now. No registration or app download needed.',
    'cta.btn':'Analyze My Body Now',
    'footer.text':'Personal Health Platform · Made with ❤️ for Everyone',
    'bmi.badge':'⚖️ Smart Calculator','bmi.title':'BMI & Body Analyzer',
    'bmi.sub':'Enter your data to get an accurate and personalized body composition analysis.',
    'bmi.nameLabel':'Name (Optional)','bmi.namePlaceholder':'Your name...',
    'bmi.ageLabel':'Age (years)','bmi.genderLabel':'Gender',
    'bmi.male':'👨 Male','bmi.female':'👩 Female',
    'bmi.heightLabel':'Height (cm)','bmi.weightLabel':'Weight (kg)',
    'bmi.activityLabel':'Current Activity Level',
    'bmi.act1':'🛋️ Sedentary','bmi.act2':'🚶 Light','bmi.act3':'🏃 Moderate','bmi.act4':'💪 Active',
    'bmi.error':'⚠️ Please fill in your height and weight first.',
    'bmi.calcBtn':'⚡ Analyze Now',
    'result.heading':'BMI Analysis Result',
    'result.scaleUnder':'Underweight\n<18.5','result.scaleNormal':'Normal\n18.5–24.9',
    'result.scaleOver':'Overweight\n25–29.9','result.scaleObese':'Obese\n>30',
    'result.idealLabel':'Ideal Weight (kg)','result.calorieLabel':'Daily Calories',
    'result.tipsTitle':'Recommendations For You',
    'result.goalTitle':'🎯 What Is Your Main Goal?',
    'result.goalSub':'Now that you know your body condition, choose a goal for more personalized workout & meal recommendations.',
    'result.goalLose':'📉 Lose Weight','result.goalGain':'📈 Gain Weight',
    'result.goalMaintain':'⚖️ Maintain Weight','result.goalHealthy':'💚 Stay Healthy',
    'result.btnWorkout':'🏋️ See Workout Plan','result.btnMeal':'🥗 See Meal Plan',
    'result.btnRecalc':'🔄 Recalculate',
    'result.catKurus':'😟 Underweight','result.catNormal':'😊 Normal — Ideal',
    'result.catGemuk':'⚠️ Overweight','result.catObese':'🚨 Obese',
    'result.diffExcess':'Excess','result.diffLack':'Deficit','result.diffIdeal':'Already Ideal!',
    'result.tipsKurus':['Increase calories by 200–300 kcal/day gradually','Focus on weight training to build muscle mass','Consume high protein: chicken, eggs, tofu, tempeh','Eat 5–6 times a day in smaller portions','Prioritize strength training over cardio'],
    'result.tipsNormal':['Maintain a balanced and varied diet','Combine cardio and weight training 3–4x/week','Stay hydrated with at least 2 liters of water daily','Get enough sleep: 7–8 hours per night','Monitor your weight regularly every week'],
    'result.tipsGemuk':['Reduce calories by 300–500 kcal/day from your needs','Increase cardio: brisk walking, cycling, swimming','Reduce foods high in sugar and saturated fat','Eat more vegetables, fruits, and lean protein','Log your daily food intake to stay mindful'],
    'result.tipsObese':['Consult a doctor or nutritionist before an intense program','Start with 20–30 minutes of walking per day','Reduce processed food, fast food, and sugary drinks','Set realistic targets: lose 0.5–1 kg per week','Find a support system or healthy diet community'],
    'wo.badge':'🏋️ Personalized Plan','wo.title':'Workout Recommendation',
    'wo.sub':'Workout recommendations tailored to your condition and goals.',
    'wo.catAll':'All','wo.catBulk':'💪 Mass Building','wo.catMaint':'⚖️ Maintenance',
    'wo.catBurn':'🔥 Fat Burning','wo.catBeginner':'🚶 Beginner',
    'wo.catCardio':'❤️ Cardio','wo.catStrength':'🏋️ Strength',
    'wo.bannerSub':'Workouts are already customized. You can change the filter anytime.',
    'wo.bannerBtn':'Update','wo.sidebarTitle':'Choose Workout',
    'wo.emptyTitle':'Choose a workout from the left list','wo.emptySub':'Click one to see details & full guide',
    'wo.noData':'No workouts for this category.',
    'wo.aboutLabel':'About This Exercise','wo.howLabel':'How To Do It','wo.levelLabel':'Level:','wo.durationLabel':'Duration',
    'wo.bmiBannerPrefix':'BMI',
    'meal.badge':'🥗 Nutrition Plan','meal.title':'Meal Recommendation',
    'meal.sub':'Healthy and nutritious food recommendations tailored to your calorie needs.',
    'meal.bannerSub':'Meal plan is already adjusted to your daily needs.',
    'meal.bannerPrefix':'Daily calorie target:','meal.bannerGoal_turun':'losing','meal.bannerGoal_naik':'gaining',
    'meal.bannerGoal_jaga':'maintaining','meal.bannerGoal_sehat':'maintaining','meal.bannerSuffix':'weight.',
    'meal.catAll':'All','meal.catBreakfast':'🌅 Breakfast','meal.catLunch':'☀️ Lunch',
    'meal.catDinner':'🌙 Dinner','meal.catSnack':'🍎 Snack',
    'meal.catLowCal':'📉 Low Calorie','meal.catHighPro':'📈 High Protein',
    'meal.noData':'No meals for this category.',
  }
};

/* ════════════════════════════════════════
   WORKOUT DB — bilingual
════════════════════════════════════════ */
const workoutDB = [
  {id:1,cat:'kurus',type:{id:'Beban',en:'Strength'},emoji:'🏋️',video:'olahraga/squatbarbel.mp4',
   name:{id:'Squat Barbell',en:'Barbell Squat'},
   desc:{id:'Latihan gabungan terbaik untuk membangun massa otot kaki dan bokong. Lakukan dengan teknik yang benar — punggung lurus, lutut mengikuti arah jari kaki.',en:'The best compound exercise to build leg and glute mass. Perform with correct technique — straight back, knees following the direction of your toes.'},
   tags:{id:['4 Set','8–10 Ulangan','Istirahat 2 menit'],en:['4 Sets','8–10 Reps','Rest 2 min']},
   kal:'250–350 kal/hr',dur:{id:'45 menit',en:'45 min'},
   level:{id:'Menengah',en:'Intermediate'},
   otot:{id:'Paha, Bokong, Inti',en:'Quads, Glutes, Core'},
   steps:{id:['Berdiri dengan kaki selebar bahu, barbel di punggung atas.','Turunkan tubuh seolah duduk — paha sejajar lantai.','Dorong kembali ke atas melalui tumit.','Jaga dada tegak dan punggung lurus sepanjang gerakan.'],en:['Stand with feet shoulder-width apart, barbell on upper back.','Lower your body as if sitting — thighs parallel to the floor.','Push back up through your heels.','Keep chest up and back straight throughout the movement.']}},
  {id:2,cat:'kurus',type:{id:'Beban',en:'Strength'},emoji:'💀',video:'olahraga/deadlift.mp4',
   name:{id:'Deadlift',en:'Deadlift'},
   desc:{id:'Raja semua latihan. Membangun kekuatan seluruh tubuh terutama punggung bawah, paha belakang, dan bokong. Wajib ada dalam program penambahan massa.',en:'The king of all exercises. Builds full-body strength, especially the lower back, hamstrings, and glutes. A must in any mass-building program.'},
   tags:{id:['3 Set','6–8 Ulangan','Istirahat 3 menit'],en:['3 Sets','6–8 Reps','Rest 3 min']},
   kal:'300–400 kal/hr',dur:{id:'40 menit',en:'40 min'},
   level:{id:'Menengah',en:'Intermediate'},
   otot:{id:'Punggung, Paha Belakang, Bokong',en:'Back, Hamstrings, Glutes'},
   steps:{id:['Kaki selebar pinggul, barbel di atas tengah kaki.','Condong ke depan, pegang barbel selebar bahu.','Dorong lantai, angkat barbel dekat tubuh.','Luruskan pinggul dan lutut secara bersamaan hingga berdiri tegak.'],en:['Feet hip-width apart, bar over mid-foot.','Hinge forward, grip bar shoulder-width.','Push the floor away and pull bar close to your body.','Straighten hips and knees simultaneously until fully upright.']}},
  {id:3,cat:'kurus',type:{id:'Beban',en:'Strength'},emoji:'🤜',video:'olahraga/benchpress.mp4',
   name:{id:'Bench Press',en:'Bench Press'},
   desc:{id:'Latihan utama untuk dada, bahu depan, dan trisep. Dasar untuk kekuatan dan massa tubuh bagian atas yang penuh.',en:'The primary exercise for chest, front shoulders, and triceps. The foundation for upper body strength and mass.'},
   tags:{id:['4 Set','8–10 Ulangan','Istirahat 2 menit'],en:['4 Sets','8–10 Reps','Rest 2 min']},
   kal:'200–280 kal/hr',dur:{id:'40 menit',en:'40 min'},
   level:{id:'Menengah',en:'Intermediate'},
   otot:{id:'Dada, Bahu, Trisep',en:'Chest, Shoulders, Triceps'},
   steps:{id:['Berbaring di bangku, mata di bawah barbel.','Pegang barbel selebar satu setengah bahu.','Turunkan barbel ke dada bagian bawah secara terkontrol.','Dorong barbel ke atas dengan kuat, jaga siku tidak terlalu mengembang.'],en:['Lie on bench, eyes under the bar.','Grip bar 1.5x shoulder width.','Lower bar to lower chest in a controlled manner.','Press bar up powerfully, keeping elbows at about 75°.']}},
  {id:4,cat:'kurus',type:{id:'Beban',en:'Strength'},emoji:'🧗',video:'olahara/benchpress.mp4',
   name:{id:'Pull-Up',en:'Pull-Up'},
   desc:{id:'Latihan terbaik untuk lebar punggung dan bisep. Tambahkan beban bila bisa lebih dari 12 ulangan. Indikator kekuatan tubuh bagian atas yang sejati.',en:'The best exercise for back width and biceps. Add weight if you can do more than 12 reps. A true indicator of upper body strength.'},
   tags:{id:['4 Set','Maks. Ulangan','Istirahat 90 detik'],en:['4 Sets','Max Reps','Rest 90 sec']},
   kal:'200–260 kal/hr',dur:{id:'30 menit',en:'30 min'},
   level:{id:'Menengah–Berat',en:'Intermediate–Hard'},
   otot:{id:'Punggung Luar, Bisep',en:'Lats, Biceps, Mid-Back'},
   steps:{id:['Pegang palang selebar bahu, telapak tangan menjauhi wajah.','Tarik tubuh ke atas hingga dagu melewati palang.','Turunkan perlahan dalam 2–3 detik.','Jangan gunakan ayunan kaki sebagai momentum.'],en:['Grip bar shoulder-width, palms facing away.','Pull body up until chin clears the bar.','Lower slowly over 2–3 seconds.','Do not use leg swing for momentum.']}},
  {id:5,cat:'normal',type:{id:'Kardio',en:'Cardio'},emoji:'⚡',video:'olahraga/full-up.mp4',
   name:{id:'Sirkuit HIIT',en:'HIIT Circuit'},
   desc:{id:'Kombinasi latihan intensitas tinggi dan rendah bergantian. Efektif mempertahankan komposisi tubuh dan meningkatkan kapasitas kardiovaskular.',en:'Alternating high and low intensity exercises. Effective for maintaining body composition and improving cardiovascular capacity.'},
   tags:{id:['4 Ronde','20 dtk kerja','10 dtk istirahat'],en:['4 Rounds','20 sec work','10 sec rest']},
   kal:'400–600 kal/hr',dur:{id:'30 menit',en:'30 min'},
   level:{id:'Menengah',en:'Intermediate'},
   otot:{id:'Seluruh Tubuh',en:'Full Body'},
   steps:{id:['Ronde 1: Lompat bintang → Push-up → Lari di tempat → Squat lompat','Istirahat 60 detik antar ronde.','Ronde 2–4: Ulangi dengan intensitas lebih tinggi.','Pendinginan 5 menit dengan peregangan statis.'],en:['Round 1: Jumping jacks → Push-ups → High knees → Squat jumps','Rest 60 seconds between rounds.','Rounds 2–4: Repeat with increased intensity.','Cool down 5 minutes with static stretching.']}},
  {id:6,cat:'normal',type:{id:'Beban',en:'Strength'},emoji:'🤸',video:'olahraga/sirkuithit.mp4',
   name:{id:'Latihan Fungsional',en:'Functional Training'},
   desc:{id:'Latihan yang meniru gerakan sehari-hari: jongkok, lunges, dorong, tarik. Meningkatkan kualitas gerak dan kekuatan fungsional tubuh.',en:'Exercises that mimic everyday movements: squat, lunge, push, pull. Improves movement quality and functional strength.'},
   tags:{id:['3 Set','12–15 Ulangan','Istirahat 60 dtk'],en:['3 Sets','12–15 Reps','Rest 60 sec']},
   kal:'280–380 kal/hr',dur:{id:'45 menit',en:'45 min'},
   level:{id:'Semua Tingkatan',en:'All Levels'},
   otot:{id:'Seluruh Tubuh',en:'Full Body'},
   steps:{id:['Goblet squat → Deadlift Rumania dengan dumbel','Push-up variasi → Rowing dengan dumbel','Lunges mundur → Jalan membawa beban','Plank tahan 60 detik sebagai penutup.'],en:['Goblet squat → Dumbbell Romanian deadlift','Push-up variations → Dumbbell row','Reverse lunges → Farmer carry','60-second plank hold as a finisher.']}},
  {id:7,cat:'normal',type:{id:'Fleksibilitas',en:'Flexibility'},emoji:'🧘',video:'yoga.mp4',
   name:{id:'Yoga Aliran Kekuatan',en:'Power Yoga Flow'},
   desc:{id:'Kombinasi kekuatan, fleksibilitas, dan kesadaran tubuh. Bagus untuk pemulihan aktif dan kesehatan sendi jangka panjang.',en:'A blend of strength, flexibility, and mindfulness. Great for active recovery and long-term joint health.'},
   tags:{id:['60 menit','Dinamis','Tahan 30 dtk'],en:['60 min','Dynamic','Hold 30 sec']},
   kal:'200–280 kal/hr',dur:{id:'60 menit',en:'60 min'},
   level:{id:'Pemula–Menengah',en:'Beginner–Intermediate'},
   otot:{id:'Seluruh Tubuh, Inti',en:'Full Body, Core'},
   steps:{id:['Mulai dengan Salam Matahari 5 putaran.','Rangkaian Pejuang I → II → III.','Posisi kursi → Papan → Anjing menghadap bawah.','Tutup dengan Savasana 5 menit.'],en:['Begin with 5 rounds of Sun Salutation.','Warrior I → II → III sequence.','Chair pose → Plank → Downward dog.','Close with 5-minute Savasana.']}},
  {id:8,cat:'gemuk',type:{id:'Kardio',en:'Cardio'},emoji:'🚴',video:'cycling.mp4',
   name:{id:'Bersepeda',en:'Cycling'},
   desc:{id:'Kardio benturan rendah yang sangat baik untuk lutut. Bisa di luar ruangan atau sepeda statis. Sangat efektif membakar lemak tanpa tekanan sendi tinggi.',en:'Low-impact cardio that is easy on the knees. Can be done outdoors or on a stationary bike. Very effective for fat burning without high joint stress.'},
   tags:{id:['Stabil atau Interval','30–60 menit','RPM 70–90'],en:['Steady or Interval','30–60 min','RPM 70–90']},
   kal:'300–600 kal/hr',dur:{id:'45 menit',en:'45 min'},
   level:{id:'Semua Tingkatan',en:'All Levels'},
   otot:{id:'Paha, Betis, Bokong',en:'Quads, Calves, Glutes'},
   steps:{id:['Atur ketinggian sadel — lutut sedikit bengkok di bawah pedal.','Pemanasan 5 menit dengan kecepatan santai.','Interval: 3 menit sedang, 1 menit cepat, ulangi 8x.','Pendinginan 5 menit dengan kecepatan sangat santai.'],en:['Set saddle height — slight knee bend at the bottom of the pedal stroke.','Warm up 5 minutes at an easy pace.','Interval: 3 min moderate, 1 min fast, repeat 8x.','Cool down 5 minutes at a very easy pace.']}},
  {id:9,cat:'gemuk',type:{id:'Kardio',en:'Cardio'},emoji:'🪢',video:'jump_rope.mp4',
   name:{id:'Lompat Tali',en:'Jump Rope'},
   desc:{id:'Salah satu latihan pembakaran kalori tertinggi per menit. Murah, mudah, dan efektif. 10 menit setara 100 kalori. Tingkatkan durasi secara bertahap.',en:'One of the highest calorie-burning exercises per minute. Cheap, easy, and effective. 10 minutes equals ~100 calories. Gradually increase duration.'},
   tags:{id:['Interval','10 menit Aktif','2 menit Istirahat'],en:['Interval','10 min On','2 min Off']},
   kal:'500–800 kal/hr',dur:{id:'20 menit',en:'20 min'},
   level:{id:'Pemula–Menengah',en:'Beginner–Intermediate'},
   otot:{id:'Betis, Bahu, Kardio',en:'Calves, Shoulders, Cardio'},
   steps:{id:['Pilih panjang tali yang pas — ujung setinggi ketiak.','Mulai dengan lompatan tunggal 2 menit, istirahat 1 menit.','Tingkatkan: 3 menit x 5 set dengan istirahat 90 detik.','Lanjutan: tambahkan lompatan ganda atau kaki bergantian.'],en:['Choose rope length — ends reach your armpits.','Start with 2-minute single jumps, rest 1 minute.','Progress: 3 min x 5 sets with 90-second rest.','Advanced: add double-unders or alternating feet.']}},
  {id:10,cat:'gemuk',type:{id:'Kardio',en:'Cardio'},emoji:'🏔️',video:'treadmill.mp4',
   name:{id:'Jalan Menanjak Treadmill',en:'Treadmill Incline Walk'},
   desc:{id:'Berjalan dengan kemiringan tinggi membakar kalori hampir setara jogging tanpa tekanan sendi. Sangat disarankan untuk pemula yang ingin membakar lemak.',en:'Walking on an incline burns nearly as many calories as jogging without joint stress. Highly recommended for beginners wanting to burn fat.'},
   tags:{id:['Kemiringan 10–15%','30–45 menit','5–6 km/jam'],en:['Incline 10–15%','30–45 min','5–6 km/h']},
   kal:'350–500 kal/hr',dur:{id:'45 menit',en:'45 min'},
   level:{id:'Pemula',en:'Beginner'},
   otot:{id:'Bokong, Paha Belakang, Betis',en:'Glutes, Hamstrings, Calves'},
   steps:{id:['Set kemiringan ke 10–15%, kecepatan 5–6 km/jam.','Jangan pegang pegangan treadmill — biarkan tangan berayun alami.','Jaga postur tegak, pandangan lurus ke depan.','Naikkan kemiringan 1% per minggu seiring kebugaran meningkat.'],en:['Set incline to 10–15%, speed 5–6 km/h.','Do not hold the treadmill handles — let your arms swing naturally.','Keep posture upright, gaze straight ahead.','Increase incline by 1% each week as fitness improves.']}},
  {id:11,cat:'obese',type:{id:'Kardio',en:'Cardio'},emoji:'🚶',video:'walking.mp4',
   name:{id:'Program Jalan Kaki',en:'Walking Program'},
   desc:{id:'Program jalan kaki bertahap mulai 15 menit, naik 5 menit tiap minggu. Titik awal yang aman dan terbukti efektif untuk pemula dengan kelebihan berat.',en:'A gradual walking program starting at 15 minutes, increasing by 5 minutes each week. A safe and proven starting point for beginners with excess weight.'},
   tags:{id:['Mulai 15 menit','Naik 5 mnt/minggu','Target 45 menit'],en:['Start 15 min','Add 5 min/week','Target 45 min']},
   kal:'150–250 kal/hr',dur:{id:'15–45 menit',en:'15–45 min'},
   level:{id:'Pemula',en:'Beginner'},
   otot:{id:'Kaki, Kardio',en:'Legs, Cardio'},
   steps:{id:['Minggu 1–2: Jalan kaki 15 menit, 5x seminggu.','Minggu 3–4: Naikkan ke 20–25 menit.','Minggu 5–8: Target 30–45 menit per sesi.','Gunakan sepatu yang sesuai dan jaga kecukupan minum.'],en:['Week 1–2: Walk 15 minutes, 5x per week.','Week 3–4: Increase to 20–25 minutes.','Week 5–8: Target 30–45 minutes per session.','Wear appropriate shoes and stay hydrated.']}},
  {id:12,cat:'obese',type:{id:'Beban',en:'Strength'},emoji:'🪑',video:'chair_exercises.mp4',
   name:{id:'Latihan dengan Kursi',en:'Chair Exercises'},
   desc:{id:'Latihan kekuatan menggunakan kursi sebagai penyangga. Sangat aman untuk sendi dan terbukti efektif membangun kekuatan dasar.',en:'Strength exercises using a chair for support. Very safe for joints and proven effective for building foundational strength.'},
   tags:{id:['3 Set','10–15 Ulangan','Istirahat 2 menit'],en:['3 Sets','10–15 Reps','Rest 2 min']},
   kal:'100–180 kal/hr',dur:{id:'30 menit',en:'30 min'},
   level:{id:'Pemula',en:'Beginner'},
   otot:{id:'Paha, Lengan, Inti',en:'Thighs, Arms, Core'},
   steps:{id:['Angkat kaki duduk: duduk tegak, angkat kaki lurus 10x.','Marching duduk: angkat lutut bergantian 30 detik.','Push-up kursi: tangan di pinggir kursi, dorong tubuh.','Putaran badan duduk: putar badan kiri-kanan dengan tangan di dada.'],en:['Seated leg raises: sit upright, raise straight legs 10x.','Seated marching: alternate knee raises for 30 seconds.','Chair push-up: hands on chair edge, push body.','Seated torso twist: rotate body left-right with hands on chest.']}},
  {id:13,cat:'kardio',type:{id:'Kardio',en:'Cardio'},emoji:'🏃',video:'jogging.mp4',
   name:{id:'Joging',en:'Jogging'},
   desc:{id:'Latihan kardio klasik paling mudah dilakukan. Mulai dengan interval jalan-lari, tingkatkan perlahan. Bagus untuk kebugaran dan kesehatan jantung.',en:'The easiest classic cardio exercise. Start with walk-run intervals, increase gradually. Great for overall fitness and heart health.'},
   tags:{id:['Interval atau Stabil','20–30 menit','Kecepatan Nyaman'],en:['Interval or Steady','20–30 min','Comfortable Pace']},
   kal:'350–600 kal/hr',dur:{id:'30 menit',en:'30 min'},
   level:{id:'Semua Tingkatan',en:'All Levels'},
   otot:{id:'Paha, Betis, Kardio',en:'Quads, Calves, Cardio'},
   steps:{id:['Pemanasan: jalan cepat 5 menit.','Joging 2 menit → jalan 1 menit, ulangi 8x.','Jaga postur — kepala tegak, bahu rileks, tangan tidak mengepal keras.','Pendinginan: jalan santai + peregangan betis dan paha.'],en:['Warm-up: brisk walk for 5 minutes.','Jog 2 minutes → walk 1 minute, repeat 8x.','Keep posture — head up, shoulders relaxed, hands loosely fisted.','Cool down: easy walk + calf and quad stretches.']}},
  {id:14,cat:'kardio',type:{id:'Kardio',en:'Cardio'},emoji:'🏸',video:'badminton.mp4',
   name:{id:'Bulu Tangkis',en:'Badminton'},
   desc:{id:'Olahraga kardio menyenangkan yang juga melatih refleks, koordinasi, dan kecepatan reaksi. Lebih seru karena dimainkan bersama orang lain.',en:'A fun cardio sport that also trains reflexes, coordination, and reaction speed. More enjoyable because it is played with others.'},
   tags:{id:['Pertandingan','45–60 menit','Kompetitif'],en:['Match Play','45–60 min','Competitive']},
   kal:'400–600 kal/hr',dur:{id:'60 menit',en:'60 min'},
   level:{id:'Semua Tingkatan',en:'All Levels'},
   otot:{id:'Lengan, Kaki, Kardio',en:'Arms, Legs, Cardio'},
   steps:{id:['Pemanasan ringan 5–10 menit.','Mulai reli santai untuk mengatur ritme.','Variasikan smash, drop shot, dan lob untuk memaksimalkan gerakan.','Pendinginan dan peregangan bahu setelah bermain.'],en:['Light warm-up 5–10 minutes.','Start with easy rallies to find your rhythm.','Vary smashes, drop shots, and clears to maximize movement.','Cool down and stretch shoulders after playing.']}},
  {id:15,cat:'beban',type:{id:'Beban',en:'Strength'},emoji:'🧱',video:'plank.mp4',
   name:{id:'Progres Plank',en:'Plank Progression'},
   desc:{id:'Program plank bertahap dari 20 detik hingga 3 menit. Membangun kestabilan inti yang kuat sebagai fondasi semua latihan lainnya.',en:'A gradual plank program from 20 seconds to 3 minutes. Builds strong core stability as the foundation for all other exercises.'},
   tags:{id:['3 Set','Tahan Maksimal','Istirahat 60 dtk'],en:['3 Sets','Max Hold','Rest 60 sec']},
   kal:'150–200 kal/hr',dur:{id:'20 menit',en:'20 min'},
   level:{id:'Semua Tingkatan',en:'All Levels'},
   otot:{id:'Inti, Bahu, Punggung',en:'Core, Shoulders, Back'},
   steps:{id:['Posisi plank: siku di bawah bahu, tubuh lurus dari kepala ke tumit.','Minggu 1: 3x20 detik. Minggu 2: 3x30 detik.','Variasi: plank samping, plank dengan angkat kaki, plank ke push-up.','Jangan biarkan pinggul turun atau naik terlalu tinggi.'],en:['Plank position: elbows under shoulders, body straight head to heels.','Week 1: 3x20 sec. Week 2: 3x30 sec.','Variations: side plank, plank with leg raise, plank to push-up.','Do not let hips sag or rise too high.']}},
  {id:16,cat:'beban',type:{id:'Beban',en:'Strength'},emoji:'🏋️',video:'dumbbell.mp4',
   name:{id:'Dumbel Seluruh Tubuh',en:'Dumbbell Full Body'},
   desc:{id:'Program latihan dumbel mencakup semua kelompok otot utama dalam satu sesi. Efisien dan efektif untuk kebugaran menyeluruh.',en:'A dumbbell program covering all major muscle groups in one session. Efficient and effective for overall fitness.'},
   tags:{id:['3 Set','10–12 Ulangan','Istirahat 90 dtk'],en:['3 Sets','10–12 Reps','Rest 90 sec']},
   kal:'280–380 kal/hr',dur:{id:'50 menit',en:'50 min'},
   level:{id:'Pemula–Menengah',en:'Beginner–Intermediate'},
   otot:{id:'Seluruh Tubuh',en:'Full Body'},
   steps:{id:['Squat dumbel (kaki) → Chest press dumbel (dada)','Rowing membungkuk dengan dumbel (punggung) → Press bahu dumbel (bahu)','Curl bisep dumbel → Ekstensi trisep overhead','Lunges dumbel → Deadlift Rumania sebagai penutup.'],en:['Dumbbell squat (legs) → Dumbbell chest press (chest)','Bent-over dumbbell row (back) → Dumbbell shoulder press (shoulders)','Dumbbell bicep curl → Overhead tricep extension','Dumbbell lunges → Romanian deadlift as a finisher.']}},
];

/* ════════════════════════════════════════
   MEAL DB — bilingual
════════════════════════════════════════ */
const mealDB = [
  {cat:'sarapan',emoji:'🥣',bgColor:'#FFF8E1',
   title:{id:'Oatmeal Buah Segar',en:'Fresh Fruit Oatmeal'},type:{id:'Sarapan',en:'Breakfast'},
   desc:{id:'Oat gulung dengan potongan pisang, stroberi, dan madu. Sumber serat tinggi untuk energi tahan lama sepanjang pagi.',en:'Rolled oats with sliced banana, strawberries, and honey. A high-fiber source for lasting energy throughout the morning.'},
   nutrition:{cal:{id:'350 kkal',en:'350 kcal'},protein:{id:'12g Protein',en:'12g Protein'},carb:{id:'58g Karbo',en:'58g Carbs'},fat:{id:'8g Lemak',en:'8g Fat'}}},
  {cat:'sarapan',emoji:'🥚',bgColor:'#E8F5E9',
   title:{id:'Telur Rebus + Roti Gandum',en:'Boiled Eggs + Whole Wheat Toast'},type:{id:'Sarapan',en:'Breakfast'},
   desc:{id:'2 butir telur rebus dengan 2 lembar roti gandum dan alpukat. Kombinasi protein dan lemak sehat yang sempurna.',en:'2 boiled eggs with 2 slices of whole wheat bread and avocado. The perfect combination of protein and healthy fats.'},
   nutrition:{cal:{id:'380 kkal',en:'380 kcal'},protein:{id:'22g Protein',en:'22g Protein'},carb:{id:'35g Karbo',en:'35g Carbs'},fat:{id:'16g Lemak',en:'16g Fat'}}},
  {cat:'sarapan',emoji:'🥗',bgColor:'#E8F5E9',
   title:{id:'Mangkuk Smoothie Hijau',en:'Green Smoothie Bowl'},type:{id:'Sarapan',en:'Breakfast'},
   desc:{id:'Blender bayam, pisang, mangga, dan susu almond. Topping granola dan biji chia. Nutrisi padat dalam sajian cantik.',en:'Blended spinach, banana, mango, and almond milk. Topped with granola and chia seeds. Dense nutrition in a beautiful bowl.'},
   nutrition:{cal:{id:'320 kkal',en:'320 kcal'},protein:{id:'10g Protein',en:'10g Protein'},carb:{id:'52g Karbo',en:'52g Carbs'},fat:{id:'9g Lemak',en:'9g Fat'}}},
  {cat:'sarapan',emoji:'🍶',bgColor:'#F3E5F5',
   title:{id:'Parfait Yogurt Yunani',en:'Greek Yogurt Parfait'},type:{id:'Sarapan',en:'Breakfast'},
   desc:{id:'Yogurt Yunani tinggi protein dengan granola, buah beri segar, dan sedikit madu. Mudah dan sangat bergizi.',en:'High-protein Greek yogurt with granola, fresh berries, and a drizzle of honey. Easy and incredibly nutritious.'},
   nutrition:{cal:{id:'290 kkal',en:'290 kcal'},protein:{id:'20g Protein',en:'20g Protein'},carb:{id:'35g Karbo',en:'35g Carbs'},fat:{id:'6g Lemak',en:'6g Fat'}}},
  {cat:'sarapan',emoji:'🫙',bgColor:'#FFF3E0',
   title:{id:'Oat Rendam Semalam',en:'Overnight Oats'},type:{id:'Sarapan',en:'Breakfast'},
   desc:{id:'Oat direndam semalam dengan susu, biji chia, dan buah. Siap langsung dimakan di pagi hari tanpa perlu memasak.',en:'Oats soaked overnight with milk, chia seeds, and fruit. Ready to eat in the morning without any cooking.'},
   nutrition:{cal:{id:'340 kkal',en:'340 kcal'},protein:{id:'14g Protein',en:'14g Protein'},carb:{id:'50g Karbo',en:'50g Carbs'},fat:{id:'10g Lemak',en:'10g Fat'}}},
  {cat:'makan-siang',emoji:'🍗',bgColor:'#FFF8E1',
   title:{id:'Nasi Merah Ayam Panggang',en:'Brown Rice & Grilled Chicken'},type:{id:'Makan Siang',en:'Lunch'},
   desc:{id:'Nasi merah 150g dengan dada ayam panggang tanpa kulit, tumis brokoli, dan saus lemon. Seimbang dan mengenyangkan.',en:'150g brown rice with skinless grilled chicken breast, sautéed broccoli, and lemon sauce. Balanced and filling.'},
   nutrition:{cal:{id:'480 kkal',en:'480 kcal'},protein:{id:'38g Protein',en:'38g Protein'},carb:{id:'52g Karbo',en:'52g Carbs'},fat:{id:'10g Lemak',en:'10g Fat'}}},
  {cat:'makan-siang',emoji:'🥗',bgColor:'#E1F5FE',
   title:{id:'Salad Tuna Quinoa',en:'Tuna Quinoa Salad'},type:{id:'Makan Siang',en:'Lunch'},
   desc:{id:'Quinoa, tuna kalengan, mentimun, tomat ceri, dan saus minyak zaitun. Tinggi protein dan omega-3.',en:'Quinoa, canned tuna, cucumber, cherry tomatoes, and olive oil dressing. High in protein and omega-3.'},
   nutrition:{cal:{id:'420 kkal',en:'420 kcal'},protein:{id:'35g Protein',en:'35g Protein'},carb:{id:'40g Karbo',en:'40g Carbs'},fat:{id:'12g Lemak',en:'12g Fat'}}},
  {cat:'makan-siang',emoji:'🥜',bgColor:'#F1F8E9',
   title:{id:'Gado-Gado Sehat',en:'Healthy Gado-Gado'},type:{id:'Makan Siang',en:'Lunch'},
   desc:{id:'Sayuran rebus (kangkung, kacang panjang, tauge) dengan tempe dan telur rebus. Saus kacang rendah lemak.',en:'Boiled vegetables (water spinach, long beans, bean sprouts) with tempeh and boiled eggs. Low-fat peanut sauce.'},
   nutrition:{cal:{id:'390 kkal',en:'390 kcal'},protein:{id:'22g Protein',en:'22g Protein'},carb:{id:'42g Karbo',en:'42g Carbs'},fat:{id:'15g Lemak',en:'15g Fat'}}},
  {cat:'makan-siang',emoji:'🍜',bgColor:'#FFF8E1',
   title:{id:'Soto Ayam Bening',en:'Clear Chicken Soto'},type:{id:'Makan Siang',en:'Lunch'},
   desc:{id:'Soto ayam kuah bening tanpa santan, sarat sayuran dan tauge. Rendah kalori namun sangat mengenyangkan.',en:'Clear chicken soup without coconut milk, packed with vegetables and bean sprouts. Low in calories yet very filling.'},
   nutrition:{cal:{id:'310 kkal',en:'310 kcal'},protein:{id:'28g Protein',en:'28g Protein'},carb:{id:'28g Karbo',en:'28g Carbs'},fat:{id:'8g Lemak',en:'8g Fat'}}},
  {cat:'makan-siang',emoji:'🌯',bgColor:'#FCE4EC',
   title:{id:'Wrap Gandum Utuh',en:'Whole Wheat Wrap'},type:{id:'Makan Siang',en:'Lunch'},
   desc:{id:'Tortilla gandum berisi ayam goreng tanpa minyak, selada, tomat, dan saus yogurt. Praktis dan bergizi tinggi.',en:'Whole wheat tortilla filled with oil-free grilled chicken, lettuce, tomato, and yogurt sauce. Practical and highly nutritious.'},
   nutrition:{cal:{id:'410 kkal',en:'410 kcal'},protein:{id:'30g Protein',en:'30g Protein'},carb:{id:'45g Karbo',en:'45g Carbs'},fat:{id:'10g Lemak',en:'10g Fat'}}},
  {cat:'makan-malam',emoji:'🐟',bgColor:'#E1F5FE',
   title:{id:'Ikan Bakar Sayur Kukus',en:'Grilled Fish & Steamed Veggies'},type:{id:'Makan Malam',en:'Dinner'},
   desc:{id:'Ikan kakap atau kembung bakar dengan rempah, disajikan dengan sayuran kukus dan nasi merah porsi kecil.',en:'Grilled snapper or mackerel with spices, served with steamed vegetables and a small portion of brown rice.'},
   nutrition:{cal:{id:'380 kkal',en:'380 kcal'},protein:{id:'35g Protein',en:'35g Protein'},carb:{id:'30g Karbo',en:'30g Carbs'},fat:{id:'10g Lemak',en:'10g Fat'}}},
  {cat:'makan-malam',emoji:'🍄',bgColor:'#F3E5F5',
   title:{id:'Sup Krim Jamur',en:'Mushroom Cream Soup'},type:{id:'Makan Malam',en:'Dinner'},
   desc:{id:'Sup jamur krim rendah kalori menggunakan susu skim. Hangat, menenangkan, dan rendah karbohidrat.',en:'Low-calorie mushroom cream soup using skim milk. Warm, comforting, and low in carbohydrates.'},
   nutrition:{cal:{id:'220 kkal',en:'220 kcal'},protein:{id:'12g Protein',en:'12g Protein'},carb:{id:'18g Karbo',en:'18g Carbs'},fat:{id:'10g Lemak',en:'10g Fat'}}},
  {cat:'makan-malam',emoji:'🧆',bgColor:'#FFF8E1',
   title:{id:'Tempe Tahu Bacem',en:'Bacem Tempeh & Tofu'},type:{id:'Makan Malam',en:'Dinner'},
   desc:{id:'Tempe dan tahu bacem panggang, sajian protein nabati khas Indonesia yang kaya isoflavon dan nutrisi penting.',en:'Grilled bacem-style tempeh and tofu, an Indonesian plant-based protein dish rich in isoflavones and essential nutrients.'},
   nutrition:{cal:{id:'320 kkal',en:'320 kcal'},protein:{id:'24g Protein',en:'24g Protein'},carb:{id:'25g Karbo',en:'25g Carbs'},fat:{id:'12g Lemak',en:'12g Fat'}}},
  {cat:'makan-malam',emoji:'🥘',bgColor:'#E8F5E9',
   title:{id:'Tumis Ayam Sayur',en:'Chicken Stir Fry'},type:{id:'Makan Malam',en:'Dinner'},
   desc:{id:'Tumis ayam dengan brokoli, wortel, paprika, dan saus tiram rendah garam. Cepat masak dan kaya warna.',en:'Stir-fried chicken with broccoli, carrots, bell peppers, and low-sodium oyster sauce. Quick to cook and full of color.'},
   nutrition:{cal:{id:'350 kkal',en:'350 kcal'},protein:{id:'32g Protein',en:'32g Protein'},carb:{id:'22g Karbo',en:'22g Carbs'},fat:{id:'12g Lemak',en:'12g Fat'}}},
  {cat:'snack',emoji:'🫘',bgColor:'#F1F8E9',
   title:{id:'Edamame Rebus',en:'Boiled Edamame'},type:{id:'Camilan',en:'Snack'},
   desc:{id:'Kacang edamame rebus tanpa garam berlebih. Camilan tinggi protein yang mengenyangkan dan mudah disiapkan.',en:'Boiled edamame without excess salt. A high-protein snack that is filling and easy to prepare.'},
   nutrition:{cal:{id:'120 kkal',en:'120 kcal'},protein:{id:'12g Protein',en:'12g Protein'},carb:{id:'10g Karbo',en:'10g Carbs'},fat:{id:'5g Lemak',en:'5g Fat'}}},
  {cat:'snack',emoji:'🍎',bgColor:'#FCE4EC',
   title:{id:'Apel + Selai Almond',en:'Apple + Almond Butter'},type:{id:'Camilan',en:'Snack'},
   desc:{id:'1 buah apel dengan 2 sendok selai almond tanpa gula. Kombinasi serat dan lemak sehat yang sempurna.',en:'1 apple with 2 tablespoons of sugar-free almond butter. The perfect combination of fiber and healthy fats.'},
   nutrition:{cal:{id:'200 kkal',en:'200 kcal'},protein:{id:'5g Protein',en:'5g Protein'},carb:{id:'28g Karbo',en:'28g Carbs'},fat:{id:'9g Lemak',en:'9g Fat'}}},
  {cat:'snack',emoji:'🍫',bgColor:'#EDE7F6',
   title:{id:'Batangan Protein Buatan Sendiri',en:'Homemade Protein Bar'},type:{id:'Camilan',en:'Snack'},
   desc:{id:'Batangan oat, madu, cokelat hitam, dan protein. Camilan sebelum atau sesudah olahraga yang praktis dan lezat.',en:'Oat, honey, dark chocolate, and protein bar. A practical and delicious pre or post-workout snack.'},
   nutrition:{cal:{id:'180 kkal',en:'180 kcal'},protein:{id:'15g Protein',en:'15g Protein'},carb:{id:'20g Karbo',en:'20g Carbs'},fat:{id:'5g Lemak',en:'5g Fat'}}},
  {cat:'snack',emoji:'🥚',bgColor:'#E8F5E9',
   title:{id:'Telur Rebus + Teh Hijau',en:'Boiled Eggs + Green Tea'},type:{id:'Camilan',en:'Snack'},
   desc:{id:'2 telur rebus dengan segelas teh hijau tanpa gula. Camilan sederhana kaya protein dan antioksidan.',en:'2 boiled eggs with a glass of unsweetened green tea. A simple snack rich in protein and antioxidants.'},
   nutrition:{cal:{id:'160 kkal',en:'160 kcal'},protein:{id:'14g Protein',en:'14g Protein'},carb:{id:'2g Karbo',en:'2g Carbs'},fat:{id:'11g Lemak',en:'11g Fat'}}},
  {cat:'diet',emoji:'🥬',bgColor:'#E8F5E9',
   title:{id:'Salad Caesar Rendah Lemak',en:'Low-Fat Caesar Salad'},type:{id:'Rendah Kalori',en:'Low Calorie'},
   desc:{id:'Selada romaine, ayam panggang, sedikit crouton gandum, saus caesar lite. Segar, renyah, rendah kalori.',en:'Romaine lettuce, grilled chicken, a few whole wheat croutons, lite caesar dressing. Fresh, crunchy, low calorie.'},
   nutrition:{cal:{id:'250 kkal',en:'250 kcal'},protein:{id:'25g Protein',en:'25g Protein'},carb:{id:'15g Karbo',en:'15g Carbs'},fat:{id:'8g Lemak',en:'8g Fat'}}},
  {cat:'diet',emoji:'🍚',bgColor:'#FFF8E1',
   title:{id:'Bubur Ayam Sayur',en:'Chicken Veggie Congee'},type:{id:'Rendah Kalori',en:'Low Calorie'},
   desc:{id:'Bubur ayam kuah bening dengan jahe, sayuran, dan suwiran ayam tanpa kulit. Sangat mudah dicerna.',en:'Clear chicken porridge with ginger, vegetables, and shredded skinless chicken. Very easy to digest.'},
   nutrition:{cal:{id:'270 kkal',en:'270 kcal'},protein:{id:'20g Protein',en:'20g Protein'},carb:{id:'32g Karbo',en:'32g Carbs'},fat:{id:'6g Lemak',en:'6g Fat'}}},
  {cat:'diet',emoji:'🍝',bgColor:'#FCE4EC',
   title:{id:'Mie Zukini',en:'Zucchini Noodles'},type:{id:'Rendah Kalori',en:'Low Calorie'},
   desc:{id:'Mie dari zukini dengan saus bolognese daging sapi tanpa lemak. Rendah karbohidrat, tinggi protein.',en:'Zucchini noodles (zoodles) with lean beef bolognese sauce. Low carb, high protein.'},
   nutrition:{cal:{id:'280 kkal',en:'280 kcal'},protein:{id:'28g Protein',en:'28g Protein'},carb:{id:'15g Karbo',en:'15g Carbs'},fat:{id:'12g Lemak',en:'12g Fat'}}},
  {cat:'bulking',emoji:'🥩',bgColor:'#FFF3E0',
   title:{id:'Steak + Nasi Putih',en:'Steak + White Rice'},type:{id:'Tinggi Protein',en:'High Protein'},
   desc:{id:'Steak sirloin 200g dengan nasi putih dan kentang rebus. Paket kalori dan protein lengkap untuk penambahan massa.',en:'200g sirloin steak with white rice and boiled potatoes. A complete calorie and protein package for mass building.'},
   nutrition:{cal:{id:'750 kkal',en:'750 kcal'},protein:{id:'55g Protein',en:'55g Protein'},carb:{id:'72g Karbo',en:'72g Carbs'},fat:{id:'22g Lemak',en:'22g Fat'}}},
  {cat:'bulking',emoji:'🥛',bgColor:'#E8EAF6',
   title:{id:'Minuman Penambah Massa',en:'Mass Gainer Shake'},type:{id:'Tinggi Protein',en:'High Protein'},
   desc:{id:'Susu full cream, oat, pisang, whey protein, dan selai kacang. Minuman penambah massa alami yang murah dan efektif.',en:'Full cream milk, oats, banana, whey protein, and peanut butter. A natural, affordable, and effective mass gainer shake.'},
   nutrition:{cal:{id:'680 kkal',en:'680 kcal'},protein:{id:'40g Protein',en:'40g Protein'},carb:{id:'85g Karbo',en:'85g Carbs'},fat:{id:'18g Lemak',en:'18g Fat'}}},
  {cat:'bulking',emoji:'🍝',bgColor:'#E1F5FE',
   title:{id:'Pasta Tuna Krim',en:'Tuna Cream Pasta'},type:{id:'Tinggi Protein',en:'High Protein'},
   desc:{id:'Pasta penne dengan tuna, saus krim berbasis susu skim, bawang putih, dan keju parmesan. Lezat dan mengenyangkan.',en:'Penne pasta with tuna, skim milk cream sauce, garlic, and parmesan cheese. Delicious and satisfying.'},
   nutrition:{cal:{id:'620 kkal',en:'620 kcal'},protein:{id:'42g Protein',en:'42g Protein'},carb:{id:'78g Karbo',en:'78g Carbs'},fat:{id:'16g Lemak',en:'16g Fat'}}},
];

/* ════════════════════════════════════════
   STATE & LANGUAGE ENGINE
════════════════════════════════════════ */
let currentLang = 'id';
let userData = {name:'',age:0,gender:'pria',height:0,weight:0,activity:'sedentary',goal:'turun',bmi:0,bmiCategory:'',idealWeight:0,dailyCalories:0};

function t(key){ return T[currentLang][key] || T['id'][key] || key; }

function setLang(lang) {
  if(currentLang === lang) return;
  currentLang = lang;

  // Toggle button states on ALL lang-toggle instances
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.includes(lang.toUpperCase()));
  });

  // Apply translations
  applyTranslations();

  // Re-render dynamic content
  renderWoList();
  if(activeWoId) showWoDetail(activeWoId);
  renderMealCards(currentMealCat);
  if(userData.bmi) renderResult();
  updateBanners();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if(val) el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if(val) el.placeholder = val;
  });
}

function updateBanners() {
  // Workout banner
  const woBanner = document.getElementById('wo-banner');
  if(userData.bmi) {
    woBanner.style.display = 'flex';
    const cnId = {kurus:'Kurus',normal:'Normal',gemuk:'Berat Berlebih',obese:'Obesitas'};
    const cnEn = {kurus:'Underweight',normal:'Normal',gemuk:'Overweight',obese:'Obese'};
    const cn = currentLang==='id' ? cnId : cnEn;
    const suffix = currentLang==='id' ? '. Olahraga di bawah sudah disesuaikan.' : '. Workouts below have been customized.';
    document.getElementById('wo-banner-title').textContent = t('wo.bmiBannerPrefix') + ' ' + userData.bmi + ' — ' + cn[userData.bmiCategory] + suffix;
  }
  // Meal banner
  const mealBanner = document.getElementById('meal-banner');
  if(userData.bmi) {
    mealBanner.style.display = 'flex';
    const goalKey = 'meal.bannerGoal_' + userData.goal;
    document.getElementById('meal-banner-title').textContent =
      t('meal.bannerPrefix') + ' ' + userData.dailyCalories.toLocaleString() + ' kcal ' + t(goalKey) + ' ' + t('meal.bannerSuffix');
  }
}

/* ════════════════════════════════════════
   NAV & ROUTING
════════════════════════════════════════ */
function goTo(p) {
  document.querySelectorAll('.page').forEach(x => x.classList.remove('active'));
  const tgt = document.getElementById('page-' + p);
  if(tgt){ tgt.classList.add('active'); window.scrollTo(0,0); }
  if(p==='workout') initWorkout();
  if(p==='meal') initMeal();
  if(p==='result') renderResult();
}

function selectRadio(g, el) {
  document.querySelectorAll('#'+g+' .radio-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
}
function getSelected(g) {
  const s = document.querySelector('#'+g+' .radio-option.selected');
  return s ? s.dataset.val : null;
}

/* ════════════════════════════════════════
   BMI CALCULATION
════════════════════════════════════════ */
function calculateBMI() {
  const h = parseFloat(document.getElementById('bmi-height').value);
  const w = parseFloat(document.getElementById('bmi-weight').value);
  const err = document.getElementById('bmi-error');
  if(!h || !w || h < 100 || w < 20){ err.style.display='block'; return; }
  err.style.display='none';
  userData.name = document.getElementById('bmi-name').value || 'Kamu';
  userData.age = parseInt(document.getElementById('bmi-age').value) || 25;
  userData.gender = getSelected('gender-group');
  userData.height = h; userData.weight = w;
  userData.activity = getSelected('activity-group');
  const hm = h/100;
  userData.bmi = parseFloat((w/(hm*hm)).toFixed(1));
  if(userData.bmi < 18.5) userData.bmiCategory='kurus';
  else if(userData.bmi < 25) userData.bmiCategory='normal';
  else if(userData.bmi < 30) userData.bmiCategory='gemuk';
  else userData.bmiCategory='obese';
  userData.idealWeight = parseFloat((userData.gender==='pria' ? 50+0.906*(h-152.4) : 45.5+0.906*(h-152.4)).toFixed(1));
  let bmr = userData.gender==='pria' ? 10*w+6.25*h-5*userData.age+5 : 10*w+6.25*h-5*userData.age-161;
  const am = {sedentary:1.2,light:1.375,moderate:1.55,active:1.725};
  userData.dailyCalories = Math.round(bmr*(am[userData.activity]||1.2));
  userData.goal = 'turun';
  goTo('result');
}

/* ════════════════════════════════════════
   RESULT RENDER
════════════════════════════════════════ */
function renderResult() {
  if(!userData.bmi) return;
  document.getElementById('res-bmi-num').textContent = userData.bmi;
  const cl = {kurus:'#3B9FD4',normal:'#27AE60',gemuk:'#F39C12',obese:'#E74C3C'};
  const catKey = {kurus:'result.catKurus',normal:'result.catNormal',gemuk:'result.catGemuk',obese:'result.catObese'};
  const ce = document.getElementById('res-bmi-cat');
  ce.textContent = t(catKey[userData.bmiCategory]);
  ce.style.color = cl[userData.bmiCategory];
  const bmi = userData.bmi;
  let pct;
  if(bmi<=16) pct=0; else if(bmi<=18.5) pct=(bmi-16)/(18.5-16)*23;
  else if(bmi<=25) pct=23+(bmi-18.5)/(25-18.5)*29;
  else if(bmi<=30) pct=52+(bmi-25)/(30-25)*23;
  else pct=Math.min(75+(bmi-30)/10*25,100);
  document.getElementById('bmi-ptr').style.left = pct+'%';
  document.getElementById('res-ideal').textContent = userData.idealWeight + ' kg';
  document.getElementById('res-kalori').textContent = userData.dailyCalories.toLocaleString();
  const diff = parseFloat((userData.weight - userData.idealWeight).toFixed(1));
  document.getElementById('res-selisih').textContent = (diff>0?'+':'')+diff+' kg';
  const lbl = diff>0 ? t('result.diffExcess') : diff<0 ? t('result.diffLack') : t('result.diffIdeal');
  document.getElementById('res-selisih-lbl').textContent = lbl;
  const tipsKey = {kurus:'result.tipsKurus',normal:'result.tipsNormal',gemuk:'result.tipsGemuk',obese:'result.tipsObese'};
  const tips = T[currentLang][tipsKey[userData.bmiCategory]] || [];
  document.getElementById('res-tips').innerHTML = tips.map(tip => `<li>${tip}</li>`).join('');
  const defaultGoal = {kurus:'naik',normal:'jaga',gemuk:'turun',obese:'turun'}[userData.bmiCategory]||'turun';
  document.querySelectorAll('#goal-group .radio-option').forEach(o => {
    o.classList.remove('selected');
    if(o.dataset.val === defaultGoal) o.classList.add('selected');
  });
  userData.goal = defaultGoal;
}

function setGoalAndGo(page) {
  userData.goal = getSelected('goal-group') || userData.goal;
  const am = {sedentary:1.2,light:1.375,moderate:1.55,active:1.725};
  let bmr = userData.gender==='pria' ? 10*userData.weight+6.25*userData.height-5*userData.age+5 : 10*userData.weight+6.25*userData.height-5*userData.age-161;
  let tdee = Math.round(bmr*(am[userData.activity]||1.2));
  if(userData.goal==='turun') tdee-=300;
  else if(userData.goal==='naik') tdee+=300;
  userData.dailyCalories = tdee;
  goTo(page);
}

/* ════════════════════════════════════════
   WORKOUT
════════════════════════════════════════ */
let currentWoCat = 'semua';
let activeWoId = null;

function initWorkout() {
  const banner = document.getElementById('wo-banner');
  if(userData.bmi) {
    banner.style.display = 'flex';
    updateBanners();
    const autoMap = {kurus:'kurus',normal:'normal',gemuk:'gemuk',obese:'obese'};
    currentWoCat = autoMap[userData.bmiCategory] || 'semua';
    document.querySelectorAll('#wo-cat-filter .cat-chip').forEach(c => {
      c.classList.remove('active');
      if(c.dataset.cat === currentWoCat) c.classList.add('active');
    });
  } else { banner.style.display='none'; }
  renderWoList();
}

function filterWo(cat, el) {
  currentWoCat = cat;
  document.querySelectorAll('#wo-cat-filter .cat-chip').forEach(c => c.classList.remove('active'));
  if(el) el.classList.add('active');
  activeWoId = null;
  document.getElementById('wo-detail').innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:var(--gray-400);text-align:center;padding:3rem"><div style="font-size:3rem;margin-bottom:1rem">👈</div><div style="font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:700;color:var(--gray-400)">${t('wo.emptyTitle')}</div><div style="font-size:.85rem;margin-top:.4rem">${t('wo.emptySub')}</div></div>`;
  renderWoList();
}

function renderWoList() {
  const data = currentWoCat==='semua' ? workoutDB : workoutDB.filter(w => w.cat===currentWoCat || w.type[currentLang].toLowerCase()===currentWoCat);
  const list = document.getElementById('wo-list');
  list.innerHTML = data.map(w => `
    <div class="wo-item${activeWoId===w.id?' active':''}" onclick="showWoDetail(${w.id})">
      <div class="wo-item-emoji">${w.emoji}</div>
      <div class="wo-item-info">
        <div class="wo-item-name">${w.name[currentLang]}</div>
        <div class="wo-item-meta">${w.type[currentLang]} · ${w.dur[currentLang]}</div>
      </div>
      <div class="wo-item-kal">${w.kal.split(' ')[0]}</div>
    </div>
  `).join('');
  if(!data.length) list.innerHTML = `<div style="color:var(--gray-400);font-size:.85rem;text-align:center;padding:1.5rem">${t('wo.noData')}</div>`;
}

function showWoDetail(id) {
  activeWoId = id;
  const w = workoutDB.find(x => x.id===id);
  if(!w) return;
  document.querySelectorAll('.wo-item').forEach(el => {
    el.classList.toggle('active', el.onclick && el.onclick.toString().includes('('+id+')'));
  });
  const stepsHtml = w.steps[currentLang].map((s,i) =>
    `<div style="display:flex;gap:.75rem;margin-bottom:.75rem;align-items:flex-start">
      <div style="width:24px;height:24px;border-radius:50%;background:var(--orange);color:white;display:flex;align-items:center;justify-content:center;font-size:.72rem;font-weight:800;flex-shrink:0;margin-top:1px">${i+1}</div>
      <div style="font-size:.88rem;line-height:1.65;color:var(--gray-600)">${s}</div>
    </div>`
  ).join('');
  document.getElementById('wo-detail').innerHTML = `
    <div class="fade-up">
      <div class="wo-detail-header">
        <div class="wo-detail-emoji">${w.emoji}</div>
        <div>
          <div class="wo-detail-title">${w.name[currentLang]}</div>
          <div class="wo-detail-type">${w.type[currentLang]} · ${t('wo.levelLabel')} ${w.level[currentLang]}</div>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap">
            <span style="font-size:.75rem;background:var(--teal-light);color:var(--teal);padding:3px 10px;border-radius:999px;font-weight:600">🎯 ${w.otot[currentLang]}</span>
            <span style="font-size:.75rem;background:var(--orange-light);color:var(--orange);padding:3px 10px;border-radius:999px;font-weight:600">🔥 ${w.kal}</span>
          </div>
          <button class="btn-watch" onclick="openVideoModal(${w.id})">▶ ${currentLang==='id'?'Lihat Gerakan':'Watch Demo'}</button>
        </div>
      </div>
      <div class="wo-stat-row">
        ${w.tags[currentLang].map(tag => `<div class="wo-stat"><div class="wo-stat-val">${tag.split(' ').slice(0,2).join(' ')}</div><div class="wo-stat-label">${tag.split(' ').slice(2).join(' ')||'Target'}</div></div>`).join('')}
        <div class="wo-stat"><div class="wo-stat-val">${w.dur[currentLang]}</div><div class="wo-stat-label">${t('wo.durationLabel')}</div></div>
      </div>
      <div style="margin-bottom:1.5rem">
        <div class="wo-desc-title">${t('wo.aboutLabel')}</div>
        <div class="wo-desc-text">${w.desc[currentLang]}</div>
      </div>
      <div>
        <div class="wo-desc-title">${t('wo.howLabel')}</div>
        ${stepsHtml}
      </div>
    </div>`;
}

/* ════════════════════════════════════════
   MEAL
════════════════════════════════════════ */
let currentMealCat = 'semua';

function initMeal() {
  updateBanners();
  renderMealCards('semua');
}

function filterMeal(cat, el) {
  currentMealCat = cat;
  document.querySelectorAll('#meal-filter .cat-chip').forEach(c => c.classList.remove('active'));
  if(el) el.classList.add('active');
  renderMealCards(cat);
}

function renderMealCards(cat) {
  currentMealCat = cat;
  const data = cat==='semua' ? mealDB : mealDB.filter(m => m.cat===cat);
  document.getElementById('meal-grid').innerHTML = data.map(m => `
    <div class="meal-card">
      <div class="meal-img" style="background-color:${m.bgColor}">
        <div class="meal-img-emoji">${m.emoji}</div>
      </div>
      <div class="meal-body">
        <div class="meal-type">${m.type[currentLang]}</div>
        <div class="meal-title">${m.title[currentLang]}</div>
        <div class="meal-desc">${m.desc[currentLang]}</div>
        <div class="meal-nutrition">
          <span class="mn-item mn-cal">${m.nutrition.cal[currentLang]}</span>
          <span class="mn-item mn-pro">${m.nutrition.protein[currentLang]}</span>
          <span class="mn-item mn-carb">${m.nutrition.carb[currentLang]}</span>
          <span class="mn-item mn-fat">${m.nutrition.fat[currentLang]}</span>
        </div>
      </div>
    </div>
  `).join('');
  if(!data.length) document.getElementById('meal-grid').innerHTML = `<div style="color:var(--gray-400);text-align:center;padding:3rem;width:100%">${t('meal.noData')}</div>`;
}

/* ════════════════════════════════════════
   VIDEO MODAL
════════════════════════════════════════ */
function openVideoModal(id) {
  const w = workoutDB.find(x => x.id===id);
  if(!w) return;
  const overlay = document.getElementById('video-modal-overlay');
  const body = document.getElementById('modal-body');
  const title = document.getElementById('modal-title');
  const tip = document.getElementById('modal-tip');

  title.innerHTML = `▶ ${w.emoji} ${w.name[currentLang]}`;
  tip.textContent = currentLang==='id'
    ? 'Perhatikan teknik dengan seksama sebelum mencoba sendiri.'
    : 'Study the technique carefully before attempting on your own.';

  if(w.video) {
    body.innerHTML = `<video controls autoplay muted playsinline style="width:100%;max-height:420px;display:block;background:#000">
      <source src="${w.video}" type="video/mp4">
    </video>`;
  } else {
    body.innerHTML = `<div class="video-no-src">
      <div class="vns-icon">🎬</div>
      <div class="vns-title">${currentLang==='id'?'Video belum tersedia':'Video not available yet'}</div>
      <div class="vns-sub">${currentLang==='id'?'Tambahkan file video dengan nama:':'Add video file named:'}</div>
      <span class="vns-file">${w.video||'video_'+w.id+'.mp4'}</span>
    </div>`;
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal(e) {
  if(e && e.target !== document.getElementById('video-modal-overlay')) return;
  const overlay = document.getElementById('video-modal-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  // Stop video playback
  const vid = overlay.querySelector('video');
  if(vid) { vid.pause(); vid.currentTime = 0; }
}

// Close with Escape key
document.addEventListener('keydown', e => { if(e.key==='Escape') closeVideoModal(); });

/* ════════════════════════════════════════
   INIT
════════════════════════════════════════ */
applyTranslations();
renderMealCards('semua');
