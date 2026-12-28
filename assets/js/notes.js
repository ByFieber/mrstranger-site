/* =========================================================
   MRSTRANGER — Field notes / Saha notları
   Each note carries both languages. Bodies are arrays of
   trusted HTML strings; edit copy here, layout lives in app.js.
   ========================================================= */
window.MR_NOTES = {
  iz: {
    tr: {
      cat: "OPSEC",
      date: "12.12.2026",
      read: "6 dk",
      title: "İz bırakmayanların izi",
      dek: "Anonimlik bir kapüşon değil, bir disiplindir.",
      body: [
        "<p>Anonimlik üzerine en yaygın yanılgı, onu bir kıyafet sanmak. Kapüşonu çekince görünmez olacağını düşünmek. Oysa iz bırakmak bir olay değil, bir alışkanlıktır. Bir oturumun açılışından, bir dosyanın adına; kullandığın klavyenin gecikmesinden, ekran görüntüsündeki bir yansımaya kadar her şey konuşur.</p>",
        "<p>İyi bir operatör, “yakalanmamak” için değil, “hangi izi bıraktığını bilmek” için çalışır. Hangi hesabı hangi ağdan açtığını, hangi tarayıcı profilini ne için kullandığını, hangi meta verinin hangi dosyada kaldığını bilir. Bu bilgi onu görünmez yapmaz; ama panikletmez. Yanılgıyı zamanında fark etmesini sağlar.</p>",
        "<p>Bu yüzden iyi opsec, heyecanlı bir kaçış planından çok, sıkıcı bir rutin gibi görünür. Ayrı profiller, temiz hesaplar, gereksiz izinlerin kapatılması, “sonra silerim” denmeyen dosyalar. Sıkıcıdır; çünkü ayakta kalan sistemlerin çoğu sıkıcıdır.</p>",
        "<p>Ve nihayetinde sorulacak soru şudur: İz bırakmamak mı istiyorsun, yoksa bıraktığın izin sana ait olduğunu mu unutmak? İkisi farklı işler. İkincisi daha pahalıya mal olur.</p>"
      ]
    },
    en: {
      cat: "OPSEC",
      date: "12.12.2026",
      read: "6 min",
      title: "The trace of those who leave none",
      dek: "Anonymity isn’t a hood. It’s a discipline.",
      body: [
        "<p>The most common mistake about anonymity is mistaking it for clothing. Pull the hood up and disappear. But leaving a trace isn’t an event; it’s a habit. From how a session opens to what a file is called, from the latency of your keyboard to the reflection in a screenshot — everything talks.</p>",
        "<p>A good operator doesn’t work to “avoid being caught”. They work to know which trace they left. Which account was opened from which network, which browser profile was used for what, which metadata stayed in which file. That knowledge doesn’t make them invisible; it keeps them from panicking. It lets them notice a mistake in time.</p>",
        "<p>So good opsec looks less like an exciting escape plan and more like a boring routine. Separate profiles, clean accounts, unnecessary permissions switched off, files that aren’t kept “to delete later”. Boring — because most systems that survive are boring.</p>",
        "<p>Which leaves the real question: do you want to leave no trace, or do you want to forget that the trace you leave is yours? Those are different jobs. The second one costs more.</p>"
      ]
    }
  },
  "sifirinci-gun": {
    tr: {
      cat: "HAZIRLIK",
      date: "28.11.2026",
      read: "5 dk",
      title: "Sıfırıncı gün",
      dek: "Kriz başlamadan önce yapılanlar, kriz anında yaptıklarını belirler.",
      body: [
        "<p>Olay müdahalesi, bir alarm çaldığında başlamaz. O an sadece, daha önce ne yaptığının görünür olduğu andır. Hangi logların tutulduğu, yedeklerin nerede durduğu, kime hangi saatte ulaşılabileceği… Bunlar kriz anında icat edilmez. Kriz anında sadece hatırlanır.</p>",
        "<p>Sıfırıncı gün, kimsenin acelesi yokken yapılan hazırlıktır. Logların düzgün aktığından emin olmak. Yedekten geri dönüşü bir kez gerçekten denemek. Bir kişinin tek başına bildiği kritik bilgiyi ikinci bir kişiye devretmek. Basit görünür. Çoğu zaman da sıkıcıdır.</p>",
        "<p>Bir saldırganın en sevdiği şey kaos değil, gecikmedir. Yanlış soruyu soran bir ekip, doğru cevabı bilse bile geç kalır. Kimin neyi yapacağını önceden yazmak, cesaret değil, nezakettir: kriz anında insanlara düşünmek için alan bırakır.</p>",
        "<p>İyi hazırlık, “başımıza bir şey gelmeyecek” duası değildir. “Bir şey geldiğinde, nereden başlayacağımızı biliyoruz” cümlesidir. Aradaki fark, o gün ortaya çıkar.</p>"
      ]
    },
    en: {
      cat: "PREP",
      date: "28.11.2026",
      read: "5 min",
      title: "Day zero",
      dek: "What you do before an incident decides what you do during it.",
      body: [
        "<p>Incident response doesn’t begin when an alarm goes off. That moment is only when the things you did earlier become visible. Which logs were kept, where backups live, who can be reached at what hour. None of this gets invented during a crisis. It only gets remembered.</p>",
        "<p>Day zero is the preparation nobody has time for on the day it matters. Making sure logs actually flow. Actually restoring from a backup once. Moving the one piece of critical knowledge that lives inside a single person’s head into a second head. It looks simple. Most of the time, it is boring.</p>",
        "<p>What an attacker likes best isn’t chaos; it’s delay. A team asking the wrong question arrives late even with the right answer. Writing down who does what in advance isn’t bravery; it’s courtesy. It leaves people room to think under pressure.</p>",
        "<p>Good preparation isn’t a prayer that nothing will happen. It’s the sentence: “When something happens, we know where to start.” The difference shows up on the day itself.</p>"
      ]
    }
  },
  arama: {
    tr: {
      cat: "OSINT",
      date: "09.11.2026",
      read: "7 dk",
      title: "Arama değil, sormak",
      dek: "İyi bir iz sürücüsü, bulduğu ilk cevaba âşık olmaz.",
      body: [
        "<p>Açık kaynak istihbaratı sanıldığı kadar gizemli değildir. Çoğu iş, doğru soruyu kurmak ve cevabı beklemeyi öğrenmekle başlar. Bir isim, bir kullanıcı adı, bir fotoğrafın çekildiği sokak… Hepsi küçük parçalardır. Tehlike, ilk bulduğun parçayı bütünün kendisi sanmaktır.</p>",
        "<p>İyi bir araştırmacı hipotezini sever ama ona âşık olmaz. Bir kaynağın neden öyle dediğini, ne zaman söylediğini ve neyi söylemediğini sorar. Aynı bilgiyi farklı kaynaklardan doğrular. Kendi önyargısını bir şüpheli gibi takip eder.</p>",
        "<p>Bir de gürültü vardır. Açık kaynak, her şeyin birbirine benzediği bir yer olabilir: yeniden paylaşılmış yanlışlar, eski ekran görüntüleri, bağlamından kopmuş cümleler. Sinyali gürültüden ayırmak, daha fazla veri toplamakla değil, daha iyi ayıklamakla olur. Bu yüzden not almak, ekran görüntüsü biriktirmekten daha değerlidir.</p>",
        "<p>Ve etik: Merak, başkasının hayatına sınırsız giriş bileti değildir. Bir bilgiyi bulabiliyor olmak, onu yaymak zorunda olduğun anlamına gelmez. Sınır, iyi bir araştırmacının en çok çalıştığı yerdir.</p>"
      ]
    },
    en: {
      cat: "OSINT",
      date: "09.11.2026",
      read: "7 min",
      title: "Not searching. Asking.",
      dek: "A good investigator doesn’t fall in love with the first answer.",
      body: [
        "<p>Open-source intelligence is less mysterious than it sounds. Most of the work begins with framing the right question and learning to wait for the answer. A name, a handle, the street where a photo was taken. All small pieces. The danger is mistaking the first piece you find for the whole.</p>",
        "<p>A good researcher loves their hypothesis but doesn’t fall in love with it. They ask why a source says what it says, when it said it, and what it leaves out. They confirm the same fact across different sources. They follow their own bias like a suspect.</p>",
        "<p>Then there’s noise. The open web can be a place where everything starts to look alike: recycled falsehoods, old screenshots, sentences stripped of context. Separating signal from noise comes not from collecting more data but from filtering better. That’s why notes matter more than a folder full of screenshots.</p>",
        "<p>And ethics: curiosity isn’t a lifetime pass into someone else’s life. Being able to find something doesn’t mean you’re entitled to publish it. The line is where a good researcher works hardest.</p>"
      ]
    }
  },
  rapor: {
    tr: {
      cat: "RAPOR",
      date: "21.10.2026",
      read: "4 dk",
      title: "Kimin için yazıyorsun?",
      dek: "Rapor, haklı çıkmak için değil, düzeltmek için yazılır.",
      body: [
        "<p>Bir sızma testinin en garip anı, teknik işin bittiği andır. Bulgular elde edilmiştir; artık onları başka birinin anlayacağı bir şekilde anlatmak gerekir. Çoğu rapor burada kaybeder. Ya çok teknik olur, karar vericiyi dışarıda bırakır; ya çok yuvarlak olur, mühendise ne yapacağını söylemez.</p>",
        "<p>İyi bir rapor iki okuyucu düşünür: zamanı az olan yönetici ve eli klavyede olan mühendis. İlki ilk sayfada riski ve önceliği görür. İkincisi aynı bulguyu adım adım yeniden üretebilir. İkisi de aynı gerçeği farklı ayrıntı düzeyinde okur; çelişmez.</p>",
        "<p>Bulgunun ciddiyetini abartmak, onu daha önemli yapmaz. “Kritik” etiketi, süslü bir dille hak edilmez; etkisiyle hak edilir. İyi bir rapor, en kötü senaryoyu değil, en olası senaryoyu ve onun nasıl kapatılacağını anlatır. Düzeltilemeyen bulgu, bulunmamış sayılır.</p>",
        "<p>Bir gün raporunuzu okuyan biri, “Bunu ben de görebilirdim” diyorsa iyi bir iş çıkarmışsınızdır. İyi güvenlik büyü değildir; dikkatle bakılmış bir yerdir.</p>"
      ]
    },
    en: {
      cat: "REPORT",
      date: "21.10.2026",
      read: "4 min",
      title: "Who are you writing for?",
      dek: "A report isn’t written to be right. It’s written to get things fixed.",
      body: [
        "<p>The strangest moment in a penetration test is when the technical work ends. You have the findings; now you have to explain them so someone else can act. Most reports lose the plot here. Too technical, and the decision-maker is left out. Too smooth, and the engineer doesn’t know what to do on Monday.</p>",
        "<p>A good report thinks of two readers: a manager short on time and an engineer with hands on the keyboard. The first sees the risk and the priority on page one. The second can reproduce the finding step by step. Both read the same truth at different depths; they don’t contradict each other.</p>",
        "<p>Exaggerating severity doesn’t make a finding more important. A “critical” label is earned by impact, not by dramatic prose. A good report describes the likeliest scenario and how to close it, not just the worst case. A finding nobody can fix counts as a finding nobody made.</p>",
        "<p>If someone reads your report and says, “I could have seen that,” you’ve done good work. Good security isn’t magic. It’s a place someone looked at carefully.</p>"
      ]
    }
  }
};
