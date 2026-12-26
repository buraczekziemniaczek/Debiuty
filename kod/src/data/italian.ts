import { alt, m, now, plan, weak } from './helpers'
import type { Move, Opening } from './types'

const f7 = weak('f7', 'Pionka f7 broni tylko król. To najsłabszy punkt czarnych w całym debiucie.')

const start: Move[] = [
  m('e4', 'Zajmujesz centrum i otwierasz drogę gońcowi f1 oraz hetmanowi.', {
    instead: 'Ruchy typu a4 czy h4 nie walczą o centrum i nie pomagają w rozwoju.',
    alternatives: [alt('d4', 'Także zajmuje centrum, ale prowadzi do debiutów zamkniętych, np. gambitu hetmańskiego.')],
  }),
  m('e5', 'Czarne zajmują tyle samo centrum i otwierają drogę swoim figurom.'),
  m('Nf3', 'Rozwijasz skoczka i od razu atakujesz pionka e5, więc czarne muszą reagować.', {
    instead: 'Hetman na h5 też atakuje e5, ale czarne odpędzą go z tempem i zyskają czas.',
    alternatives: [
      alt('Nc3', 'Partia wiedeńska: spokojniejsza, zostawia możliwość f4.'),
      alt('f4', 'Gambit królewski: ostra gra o linię f kosztem bezpieczeństwa króla.'),
    ],
    attacks: [now('f3', 'e5', 'Skoczek atakuje niebronionego pionka e5.')],
    weak: [weak('e5', 'Pionek e5 nie ma na razie żadnej obrony.')],
  }),
  m('Nc6', 'Naturalna obrona e5: rozwija skoczka i pilnuje pola d4.', {
    attacks: [now('f3', 'e5', 'Skoczek nadal naciska na e5 i wiąże skoczka c6 obroną.')],
    weak: [weak('e5', 'Pionek e5 trzyma się tylko dzięki skoczkowi c6.')],
  }),
  m('Bc4', 'Goniec celuje w f7 i kontroluje pole d5. Możesz już szykować roszadę.', {
    instead: 'Na e2 goniec też pozwala na roszadę, ale niczego nie atakuje.',
    alternatives: [
      alt('Bb5', 'Partia hiszpańska: nacisk na skoczka c6, czyli obrońcę e5.'),
      alt('d4', 'Partia szkocka: natychmiastowe otwarcie centrum.'),
    ],
    attacks: [
      now('c4', 'f7', 'Goniec patrzy prosto na f7. Samo bicie jest za wczesne, ale z pomocą skoczka groźba staje się realna.'),
      now('f3', 'e5', 'Skoczek naciska na e5.'),
    ],
    weak: [f7],
  }),
]

const bc5 = m('Bc5', 'Czarne rozwijają gońca na aktywne pole, kontrolują d4 i patrzą na Twoje f2.', { weak: [f7] })

const c3 = m('c3', 'Przygotowujesz d4, czyli duże centrum. Pionek daje też gońcowi pole ucieczki na c2.', {
  instead: 'Natychmiastowe Sg5 nic nie daje: hetman d8 po prostu bije skoczka.',
  alternatives: [
    alt('d3', 'Bardzo spokojna gra: najpierw rozwój, centrum później.'),
    alt('b4', 'Gambit Evansa: oddajesz pionka za tempo i centrum.'),
  ],
})

const nf6 = m('Nf6', 'Czarne rozwijają skoczka i atakują pionka e4, zanim zdążysz zagrać d4.')

export const italian: Opening = {
  id: 'wloska',
  name: 'Partia włoska',
  side: 'w',
  styles: ['aggressive'],
  intro: 'Szybki rozwój, goniec na c4 i nacisk na f7.',
  approach:
    'Rozwijasz figury na naturalne pola, szybko roszujesz i kierujesz gońca na f7. Potem wybierasz: powolne budowanie centrum albo otwarta walka z inicjatywą.',
  focus: [
    'Pole f7, które na początku broni tylko król.',
    'Przygotowanie ruchu d4 pionkiem c3.',
    'Szybka roszada, zanim centrum się otworzy.',
  ],
  ownPlan: 'Roszada, We1, Sbd2–f1–g3 i pchnięcie d4 w dobrym momencie. Skoczek z g3 patrzy na f5.',
  opponentPlan: 'Czarne chcą zagrać d5 i wyrównać w centrum albo wymienić Twojego silnego gońca przez Ge6 lub Sa5.',
  mistakes: [
    'Atak na f7 jedną figurą, bez wsparcia reszty.',
    'Zbyt wczesne d4, gdy nie możesz odbić pionkiem.',
    'Zapominanie o groźbie czarnych Sa5 z atakiem na gońca.',
  ],
  lines: [
    {
      id: 'glowna',
      name: 'Główna: Giuoco Piano',
      idea: 'Spokojne centrum c3 i d3, potem przeniesienie figur na skrzydło królewskie.',
      moves: [
        ...start,
        bc5,
        c3,
        nf6,
        m('d3', 'Bronisz e4 i utrzymujesz napięcie. Ruch d4 zostawiasz na później, gdy figury będą gotowe.', {
          instead: 'Hetman na e2 też broni e4, ale za wcześnie ustala jego miejsce.',
          alternatives: [alt('d4', 'Od razu otwiera centrum: gra ostrzejsza i bardziej forsowna.')],
        }),
        m('d6', 'Czarne umacniają e5 i otwierają drogę gońcowi c8.', {
          attacks: [now('c4', 'f7', 'Goniec stale pilnuje f7, więc czarne muszą uważać na Sg5.')],
          weak: [f7],
        }),
        m('O-O', 'Król jest bezpieczny, a wieża może wejść na linię e.', {
          instead: 'Sg5 przed roszadą czarne odeprą swoją roszadą, a skoczek zostanie potem odpędzony przez h6.',
          alternatives: [
            alt('b4', 'Zdobywa miejsce na skrzydle hetmańskim i odpędza gońca c5.'),
            alt('Nbd2', 'Rozwój z planem Sf1–g3, roszada chwilę później.'),
          ],
        }),
        m('a6', 'Czarne robią gońcowi pole a7, żeby nie wymienić go po b4 lub d4.'),
        m('a4', 'Powstrzymujesz b5 i zdobywasz miejsce na skrzydle hetmańskim.', {
          instead: 'Bez tego ruchu czarne mogą zagrać b5 i odepchnąć gońca z tempem.',
          alternatives: [
            alt('Re1', 'Wieża wspiera e4 i przygotowuje d4.'),
            alt('Bb3', 'Z góry usuwa gońca spod ataków b5 i Sa5.'),
          ],
        }),
        m('Ba7', 'Goniec odchodzi z góry, więc d4 i b4 nie zyskają na nim tempa.'),
        m('Re1', 'Wieża broni e4. Teraz skoczek b1 może przejść przez d2 na f1.', {
          instead: 'Natychmiastowe d4 oddaje pionka e4 pod atak skoczka f6 bez pełnej obrony.',
          alternatives: [alt('h3', 'Najpierw zabiera czarnym pole g4.')],
        }),
        m('O-O', 'Czarne chowają króla i kończą podstawowy rozwój.', {
          attacks: [now('c4', 'f7', 'Teraz f7 bronią król i wieża. Goniec nadal unieruchamia tego pionka.')],
          weak: [weak('f7', 'Po roszadzie f7 jest lepiej broniony, ale pionek jest związany: goniec c4 patrzy przez niego na króla.')],
        }),
        m('h3', 'Zabierasz pole g4 gońcowi i skoczkowi czarnych.', {
          instead: 'Przy natychmiastowym d4 czarne mogłyby zagrać Gg4 i związać skoczka broniącego centrum.',
          alternatives: [alt('Nbd2', 'Kontynuuje rozwój, ale dopuszcza Sg4 z atakiem na f2.')],
        }),
        m('h6', 'Czarne z tego samego powodu zabierają Ci pole g5.'),
        m('Nbd2', 'Skoczek rusza na f1 i dalej na g3, skąd patrzy na f5. Pozycja jest gotowa do gry środkowej.', {
          instead: 'Na a3 skoczek byłby daleko od króla czarnych i centrum.',
          alternatives: [alt('d4', 'Możliwe już teraz, ale skoczek b1 nie bierze jeszcze udziału w grze.')],
          note: 'Dalszy plan: Sf1, Sg3, a potem d4 lub Sf5.',
        }),
      ],
    },
    {
      id: 'dwa-skoczki',
      name: 'Dwa skoczki: 4.Sg5',
      idea: 'Bezpośredni atak na f7. Czarne oddają pionka za rozwój i inicjatywę.',
      moves: [
        ...start,
        m('Nf6', 'Obrona dwóch skoczków: czarne atakują e4, ale pozwalają na Sg5.', { weak: [f7] }),
        m('Ng5', 'Atakujesz f7 dwiema figurami naraz. Czarne nie mogą go łatwo obronić.', {
          instead: 'Zwykle nie rusza się dwa razy tą samą figurą w debiucie. Tu wyjątek uzasadnia konkretna groźba.',
          alternatives: [
            alt('d3', 'Spokojna i bardzo popularna obrona e4.'),
            alt('d4', 'Otwiera centrum i szybko uruchamia figury.'),
          ],
          attacks: [
            now('g5', 'f7', 'Skoczek uderza na f7 i grozi widełkami na hetmana i wieżę.'),
            now('c4', 'f7', 'Goniec wspiera bicie, więc król nie może odbić skoczka.'),
          ],
          weak: [weak('f7', 'Dwa ataki, a obrońcą jest tylko król. To realna groźba, nie tylko plan.')],
        }),
        m('d5', 'Jedyny dobry sposób: czarne zasłaniają przekątną gońca pionkiem.', {
          attacks: [
            now('g5', 'f7', 'Skoczek wciąż atakuje f7, ale goniec jest chwilowo zasłonięty.'),
            now('e4', 'd5', 'Pionek może zbić na d5 i znów otworzyć grę.'),
          ],
          weak: [weak('f7', 'f7 pozostaje słaby, gdy tylko przekątna gońca się otworzy.')],
        }),
        m('exd5', 'Zyskujesz pionka i zmuszasz czarne do decyzji.', {
          instead: 'Bicie gońcem oddaje go po Sxd5 i traci całą siłę ataku na f7.',
        }),
        m('Na5', 'Czarne atakują gońca, zamiast odbijać pionka.', {
          note: 'Po Sxd5 możliwe jest Sxf7! (atak Fegatello): król musi wyjść na e6, żeby bronić skoczka.',
          attacks: [now('g5', 'f7', 'Skoczek nadal wisi nad f7.')],
          weak: [weak('a5', 'Skoczek na brzegu nie broni centrum i może tam na długo utknąć.'), f7],
        }),
        m('Bb5+', 'Szach ratuje gońca z tempem. Czarne muszą się zasłonić.', {
          instead: 'Po cofnięciu gońca na b3 czarne wymienią go i zostaną ze skoczkiem f6 i dobrą grą.',
          alternatives: [alt('d3', 'Oddaje gońca, ale utrzymuje pionka przewagi i zwartą pozycję.')],
          attacks: [now('b5', 'e8', 'Szach po przekątnej: czarne muszą reagować.')],
        }),
        m('c6', 'Czarne oddają drugiego pionka, żeby szybciej uruchomić figury.', { attacks: [] }),
        m('dxc6', 'Przyjmujesz pionka i otwierasz pozycję.', {
          instead: 'Cofnięcie gońca pozwoliłoby czarnym odbić na d5 z idealną pozycją.',
          attacks: [now('c6', 'b7', 'Pionek atakuje b7, dlatego czarne muszą odbić.')],
        }),
        m('bxc6', 'Czarne odbijają i znów atakują gońca.', {
          attacks: [now('b5', 'c6', 'Goniec patrzy na c6, ale pionek jest broniony, więc trzeba się wycofać.')],
          weak: [weak('a7', 'Po zniknięciu pionka b pionek a7 jest odosobniony. W końcówce będzie słabością.')],
        }),
        m('Bd3', 'Nowoczesne pole: goniec pilnuje e4 i wspiera skoczka g5.', {
          instead: 'Bicie na c6 to strata gońca, bo skoczek a5 odbija.',
          alternatives: [
            alt('Be2', 'Klasyczny, solidny odwrót. Skoczek wróci potem na f3.'),
            alt('Qf3', 'Wiąże pionka c6 z wieżą a8, ale hetman wychodzi wcześnie.'),
          ],
          attacks: [now('d3', 'h7', 'Goniec i skoczek g5 patrzą na h7. Pionka bronią jeszcze skoczek f6 i wieża.')],
        }),
        m('Nd5', 'Skoczek celuje w f4 i odsłania hetmana na Twojego skoczka g5.', {
          attacks: [
            now('d3', 'h7', 'Przekątna jest otwarta, ale h7 broni wieża.'),
            now('g5', 'h7', 'Skoczek też patrzy na h7, jest jednak zaatakowany.'),
          ],
        }),
        m('Nf3', 'Wycofujesz zaatakowanego skoczka i od razu uderzasz na e5.', {
          instead: 'Skoczek na h3 byłby bezpieczny, ale bierny.',
          alternatives: [alt('Ne4', 'Skoczek w centrum, ale czarne odpędzą go przez f5.')],
          attacks: [now('f3', 'e5', 'Skoczek atakuje pionka e5.')],
          weak: [weak('e5', 'Pionek e5 stracił obrońcę, bo skoczek stoi na a5.')],
        }),
        m('Bd6', 'Czarne bronią e5 i kierują gońca na Twojego króla.', {
          weak: [weak('a5', 'Skoczek a5 stoi na brzegu, daleko od centrum i Twojego króla.')],
        }),
        m('O-O', 'Chowasz króla. Masz pionka więcej, a czarne mają aktywne figury za materiał.', {
          instead: 'Bicie na e5 traci skoczka, bo pionka broni już goniec d6.',
          alternatives: [alt('Nc3', 'Rozwija i od razu pyta skoczka d5 o zamiary.')],
          note: 'Dalszy plan: We1, Sc3 i spokojne odparcie inicjatywy. Uważaj na Sf4.',
        }),
      ],
    },
    {
      id: 'centrum',
      name: 'Giuoco Piano: 5.d4',
      idea: 'Natychmiastowe otwarcie centrum. Masz izolowanego pionka d4, ale aktywne figury.',
      moves: [
        ...start,
        bc5,
        c3,
        nf6,
        m('d4', 'Uderzasz w centrum z tempem, bo pionek atakuje gońca c5.', {
          instead: 'Czekanie dałoby czarnym czas na d6 i spokojną roszadę.',
          alternatives: [alt('d3', 'Wolniejsza wersja: utrzymuje napięcie.')],
          attacks: [
            now('d4', 'c5', 'Pionek atakuje gońca.'),
            now('d4', 'e5', 'Ten sam pionek atakuje też e5.'),
          ],
          weak: [f7],
        }),
        m('exd4', 'Czarne muszą bić, inaczej stracą centrum lub czas.', { attacks: [now('c4', 'f7', 'Goniec wciąż celuje w f7.')] }),
        m('cxd4', 'Odbijasz pionkiem i masz pełne centrum d4–e4, znów z atakiem na gońca.', {
          instead: 'Odbicie skoczkiem marnuje pracę pionka c3 i centrum znika.',
          alternatives: [alt('e5', 'Ostre, ale czarne odpowiadają d5! i przejmują inicjatywę.')],
          attacks: [now('d4', 'c5', 'Pionek zyskuje tempo na gońcu.'), now('c4', 'f7', 'Goniec celuje w f7.')],
        }),
        m('Bb4+', 'Szach to najlepsze wyjście: goniec odchodzi bez straty czasu.'),
        m('Bd2', 'Solidna zasłona. Proponujesz wymianę i kończysz rozwój.', {
          instead: 'Przesunięcie króla na f1 zachowuje figury, ale odbiera roszadę.',
          alternatives: [alt('Nc3', 'Gambit Greco: oddajesz e4 za bardzo szybki atak. Efektowny, lecz ryzykowny.')],
          attacks: [now('d2', 'b4', 'Goniec atakuje gońca b4.'), now('c4', 'f7', 'Goniec celuje w f7.')],
        }),
        m('Bxd2+', 'Wymiana upraszcza grę i zyskuje czas na d5.', {
          note: 'Po Sxe4 masz Gxb4 Sxb4, Gxf7+! Kxf7, Hb3+ i odzyskujesz figurę.',
        }),
        m('Nbxd2', 'Odbijasz skoczkiem b1: rozwijasz się i jednocześnie bronisz e4.', {
          instead: 'Odbicie hetmanem zostawia e4 bez obrony, a skoczkiem f3 cofa rozwiniętą figurę.',
        }),
        m('d5', 'Kluczowe uderzenie czarnych: rozbijają Twoje centrum.', {
          attacks: [now('e4', 'd5', 'Pionek może od razu zbić na d5.')],
        }),
        m('exd5', 'Wymieniasz pionki. Zostajesz z izolowanym d4, ale z aktywnymi figurami.', {
          instead: 'Pchnięcie e5 pozwala czarnym zbić gońca c4.',
        }),
        m('Nxd5', 'Skoczek blokuje Twojego izolowanego pionka na idealnym polu.', {
          attacks: [now('c4', 'd5', 'Goniec naciska na skoczka d5.')],
          weak: [weak('d5', 'Skoczek trzyma całą pozycję czarnych. Jeśli go usuniesz, otworzysz gońcowi drogę do f7.')],
        }),
        m('Qb3', 'Hetman wspiera nacisk na d5 i atakuje b7.', {
          instead: 'Bicie na d5 gońcem oddaje Twoją najlepszą figurę i pomaga hetmanowi czarnych.',
          alternatives: [alt('O-O', 'Najpierw bezpieczeństwo króla, nacisk na d5 później.')],
          attacks: [
            now('c4', 'd5', 'Goniec atakuje skoczka d5.'),
            plan('b3', 'd5', 'Hetman stoi za gońcem i wspiera go na tej samej przekątnej.'),
            now('b3', 'b7', 'Hetman atakuje też pionka b7.'),
          ],
        }),
        m('Nce7', 'Drugi skoczek broni d5. To solidny, choć trochę bierny ruch.'),
        m('O-O', 'Roszujesz i przygotowujesz wieże na otwarte linie.', {
          alternatives: [alt('Rc1', 'Od razu zajmuje linię c, ale król zostaje w centrum.')],
          instead: 'Przy otwartej linii e zwlekanie z roszadą jest niebezpieczne.',
        }),
        m('O-O', 'Czarne również chowają króla.'),
        m('Rfe1', 'Wieża zajmuje otwartą linię e i naciska na skoczka e7.', {
          instead: 'Wieża na d1 tylko broniłaby pionka. Na e1 jest aktywna.',
          alternatives: [alt('Ne4', 'Skoczek kieruje się na c5, silne pole w środku.')],
          attacks: [
            now('e1', 'e7', 'Wieża atakuje skoczka, który broni d5.'),
            now('c4', 'd5', 'Goniec atakuje skoczka d5.'),
            now('b3', 'b7', 'Hetman pilnuje b7 i utrudnia rozwój gońca c8.'),
          ],
        }),
        m('c6', 'Czarne umacniają d5. Ty masz aktywność i pole e5, one mają solidną blokadę.', {
          note: 'Dalszy plan: Se4–c5 lub Se5 oraz a4–a5.',
        }),
      ],
    },
    {
      id: 'evans',
      name: 'Gambit Evansa: 4.b4',
      idea: 'Pionek za czas. Budujesz centrum i utrudniasz czarnym roszadę.',
      moves: [
        ...start,
        bc5,
        m('b4', 'Oddajesz pionka, żeby odciągnąć gońca i zagrać c3 z tempem.', {
          instead: 'Zwykłe c3 przygotowuje d4 wolniej. Tu płacisz pionkiem za ruch.',
          alternatives: [
            alt('c3', 'Główna, spokojniejsza droga do d4.'),
            alt('d3', 'Cichy rozwój bez ryzyka.'),
          ],
          attacks: [now('b4', 'c5', 'Pionek atakuje gońca c5.'), now('c4', 'f7', 'Goniec celuje w f7.')],
        }),
        m('Bxb4', 'Czarne przyjmują gambit. Odmowa Gb6 też jest grywalna.', { attacks: [now('c4', 'f7', 'Goniec celuje w f7.')] }),
        m('c3', 'Atakujesz gońca i przygotowujesz d4. To zysk za oddanego pionka.', {
          instead: 'Bez tego ruchu pionek byłby oddany za darmo.',
          attacks: [now('c3', 'b4', 'Pionek atakuje gońca i zyskuje tempo.'), now('c4', 'f7', 'Goniec celuje w f7.')],
        }),
        m('Ba5', 'Goniec zostaje na przekątnej do Twojego króla i wiąże pionka c3.', { attacks: [now('c4', 'f7', 'Goniec celuje w f7.')] }),
        m('d4', 'Otwierasz centrum, zanim czarne skończą rozwój.', {
          instead: 'Wolne d3 marnuje inicjatywę, za którą oddałeś pionka.',
          alternatives: [alt('O-O', 'Najpierw roszada. Znosi związanie pionka c3, ale daje czarnym czas.')],
          attacks: [now('d4', 'e5', 'Pionek atakuje e5.'), now('c4', 'f7', 'Goniec celuje w f7.')],
        }),
        m('exd4', 'Czarne biorą drugiego pionka i wystawiają się na atak.', {
          attacks: [now('c4', 'f7', 'Goniec celuje w f7. Po Hb3 dołączy do niego hetman.')],
        }),
        m('O-O', 'Rozwój jest ważniejszy niż pionek. Król znika z otwartego centrum.', {
          instead: 'Bicie na d4 od razu nie jest możliwe: pionek c3 jest związany z królem.',
          alternatives: [alt('Qb3', 'Natychmiast podwaja nacisk na f7.')],
        }),
        m('Nge7', 'Czarne szykują roszadę i d5.', {
          weak: [weak('f7', 'f7 nadal broni tylko król. Jeśli czarne nie zdążą z d5, atak będzie bardzo silny.')],
        }),
        m('cxd4', 'Masz piękne centrum i otwarte linie dla wszystkich figur.', {
          instead: 'Skoczek na d4 byłby aktywny, ale centrum pionkowe ogranicza czarne bardziej.',
          alternatives: [alt('Ng5', 'Natychmiastowy atak na f7. Czarne odpowiadają d5.')],
        }),
        m('d5', 'Czarne oddają pole, żeby uwolnić figury. Bez d5 zostałyby zgniecione.', {
          attacks: [now('e4', 'd5', 'Pionek może zbić i utrzymać inicjatywę.')],
          weak: [f7],
        }),
        m('exd5', 'Bijesz z tempem na skoczku c6.', {
          instead: 'Pchnięcie e5 pozwoliłoby czarnym zbić gońca c4.',
          attacks: [now('d5', 'c6', 'Pionek atakuje skoczka c6.')],
        }),
        m('Nxd5', 'Czarne odbijają i zasłaniają przekątną gońca c4.', {
          attacks: [now('c4', 'd5', 'Goniec naciska na skoczka d5.')],
          weak: [weak('e8', 'Król wciąż stoi w centrum, a linia e jest otwarta. To główny cel ataku.')],
        }),
        m('Ba3', 'Goniec zabiera pole f8, więc czarne nie mogą zroszować.', {
          instead: 'Po natychmiastowym biciu na d5 czarne łatwo kończą rozwój.',
          alternatives: [alt('Qb3', 'Atakuje d5 i b7, ale pozwala czarnym zroszować.')],
          note: 'Goniec nie atakuje tu konkretnej figury, lecz przekątną a3–f8.',
        }),
        m('Be6', 'Czarne zasłaniają linię e i wzmacniają d5.', {
          weak: [weak('e8', 'Król utknął w centrum, bo goniec a3 kontroluje pole f8.')],
        }),
        m('Bb5', 'Wiążesz skoczka c6 z królem i zwiększasz nacisk.', {
          instead: 'Pozostawiony na c4 goniec jest zablokowany przez solidnego skoczka d5.',
          alternatives: [alt('Qb3', 'Patrzy na b7 i d5, czarne muszą dokładnie się bronić.')],
          attacks: [
            now('b5', 'c6', 'Goniec atakuje skoczka, który zasłania króla.'),
            plan('b5', 'e8', 'Za skoczkiem stoi król, dlatego skoczek nie może się ruszyć.'),
          ],
          weak: [
            weak('c6', 'Skoczek jest związany. Każdy kolejny atak na c6 będzie groźny.'),
            weak('e8', 'Król utknął w centrum, bo goniec a3 uniemożliwia roszadę.'),
          ],
          note: 'Dalszy plan: Hc2 lub Ha4 na c6 oraz wieże na linie c i e.',
        }),
      ],
    },
  ],
}
