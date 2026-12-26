import { alt, m, now, plan, weak } from './helpers'
import type { Move, Opening } from './types'

const d5Target = weak('d5', 'Pionek d5 trzyma centrum czarnych. Wokół niego toczy się cały debiut.')

const start: Move[] = [
  m('d4', 'Zajmujesz centrum pionkiem, którego od razu broni hetman.', {
    instead: 'Ruchy na skrzydłach oddają czarnym centrum.',
    alternatives: [alt('e4', 'Prowadzi do gry otwartej, np. partii włoskiej lub hiszpańskiej.')],
  }),
  m('d5', 'Czarne nie pozwalają Ci zagrać e4.', { weak: [d5Target] }),
  m('c4', 'Podważasz d5 pionkiem skrzydłowym. To nie jest prawdziwa ofiara: pionka łatwo odzyskasz.', {
    instead: 'Sc3 bez c4 blokuje pionka c i nie naciska na centrum.',
    alternatives: [
      alt('Nf3', 'Elastyczny rozwój, c4 można zagrać później.'),
      alt('Bf4', 'System londyński: prosty plan, ale mniejszy nacisk na d5.'),
    ],
    attacks: [now('c4', 'd5', 'Pionek c4 atakuje d5.')],
    weak: [d5Target],
  }),
]

const e6 = m('e6', 'Czarne solidnie bronią d5, ale zamykają gońca c8.', {
  weak: [d5Target, weak('c8', 'Goniec c8 jest zamknięty za pionkiem e6. To stały problem czarnych.')],
})

const nc3 = m('Nc3', 'Drugi atak na d5 i przygotowanie e4.', {
  instead: 'Wymiana na d5 od razu uwalnia gońca c8, zanim masz z tego korzyść.',
  alternatives: [alt('Nf3', 'Inna kolejność: unika niektórych ostrych wariantów.')],
  attacks: [now('c4', 'd5', 'Pionek atakuje d5.'), now('c3', 'd5', 'Skoczek atakuje d5.')],
})

const nf6 = m('Nf6', 'Czarne bronią d5 i pilnują e4.')

export const queensGambit: Opening = {
  id: 'gambit-hetmanski',
  name: 'Gambit hetmański',
  side: 'w',
  styles: ['calm'],
  intro: 'Pionkiem c4 podważasz centrum czarnych.',
  approach:
    'Naciskasz na d5 i ograniczasz figury czarnych. Gra jest strategiczna: liczy się przestrzeń, struktura pionków i dobry moment na e4.',
  focus: ['Pionek d5 i jego obrońcy.', 'Zamknięty goniec c8.', 'Linia c oraz przełom e4.'],
  ownPlan: 'Rozwój z naciskiem na d5, wieża na linię c, a potem e4 lub atak pionkami na skrzydle hetmańskim.',
  opponentPlan: 'Czarne chcą zagrać c5 lub e5, uwolnić gońca c8 i wyrównać w centrum.',
  mistakes: [
    'Rozpaczliwa obrona pionka c4: po dxc4 i tak go odzyskasz.',
    'Bicie na d5 bez liczenia taktyki (np. pułapka słonia z Sxd5 i Gb4+).',
    'Zapomnienie o rozwoju gońca f1 i roszadzie.',
  ],
  lines: [
    {
      id: 'glowna',
      name: 'Główna: odmówiony 4.Gg5',
      idea: 'Nacisk na d5 i uproszczenia, po których linia c należy do Ciebie.',
      moves: [
        ...start,
        e6,
        nc3,
        nf6,
        m('Bg5', 'Wiążesz skoczka f6, czyli ważnego obrońcę d5.', {
          instead: 'Zagranie e3 przed wyjściem gońca zamknęłoby go w obozie.',
          alternatives: [
            alt('Nf3', 'Solidny rozwój, goniec wybierze pole później.'),
            alt('cxd5', 'Wariant wymienny z jasną strukturą.'),
          ],
          attacks: [
            now('g5', 'f6', 'Goniec atakuje i wiąże skoczka broniącego d5.'),
            now('c4', 'd5', 'Pionek atakuje d5.'),
            now('c3', 'd5', 'Skoczek atakuje d5.'),
          ],
          note: 'Po Sbd7 nie bij dwa razy na d5: cxd5 exd5, Sxd5? Sxd5!, Gxd8 Gb4+ i czarne wygrywają figurę.',
        }),
        m('Be7', 'Czarne zdejmują związanie i szykują roszadę.', {
          attacks: [
            now('g5', 'f6', 'Goniec naciska na skoczka broniącego d5.'),
            now('c4', 'd5', 'Pionek atakuje d5.'),
            now('c3', 'd5', 'Skoczek atakuje d5.'),
          ],
        }),
        m('e3', 'Umacniasz d4 i c4 oraz otwierasz drogę gońcowi f1.', {
          instead: 'Pchnięcie e4 jest przedwczesne: czarne po prostu biją na e4.',
          alternatives: [alt('Nf3', 'Zwykle prowadzi do tej samej pozycji.')],
        }),
        m('O-O', 'Czarne chowają króla.'),
        m('Nf3', 'Rozwijasz skoczka i kontrolujesz e5.', {
          instead: 'Zwlekanie z rozwojem skrzydła królewskiego opóźnia Twoją roszadę.',
          alternatives: [alt('Qc2', 'Zostawia możliwość długiej roszady.')],
        }),
        m('h6', 'Czarne pytają gońca o zamiary.', { attacks: [now('g5', 'h6', 'Goniec może bić na h6, ale straciłby figurę za pionka.'), now('c4', 'd5', 'Pionek atakuje d5.')] }),
        m('Bh4', 'Utrzymujesz nacisk na skoczka f6.', {
          instead: 'Cofnięcie na f4 przerywa nacisk na skoczka.',
          alternatives: [alt('Bxf6', 'Oddaje gońca za skoczka, ale przejmuje kontrolę nad d5.')],
          attacks: [
            now('h4', 'f6', 'Goniec naciska na skoczka f6.'),
            now('c4', 'd5', 'Pionek atakuje d5.'),
            now('c3', 'd5', 'Skoczek atakuje d5.'),
          ],
        }),
        m('b6', 'System Tartakowera: goniec c8 znajdzie wyjście przez b7.', {
          weak: [d5Target, weak('c7', 'Po b6 pionek c7 stracił wsparcie. Na linii c może stać się celem.')],
        }),
        m('cxd5', 'Bijesz właśnie teraz, żeby ustalić strukturę, zanim goniec wyjdzie na b7.', {
          instead: 'Czekanie pozwala czarnym odbić na d5 figurą i otworzyć gońca b7.',
          alternatives: [
            alt('Be2', 'Kończy rozwój i utrzymuje napięcie.'),
            alt('Bd3', 'Aktywniejsze pole, ale po dxc4 goniec traci tempo.'),
          ],
          attacks: [now('d5', 'e6', 'Pionek atakuje e6.'), now('h4', 'f6', 'Goniec naciska na skoczka f6.')],
          weak: [weak('c7', 'Linia c właśnie się otworzyła, a c7 jest jej naturalnym celem.')],
        }),
        m('Nxd5', 'Czarne upraszczają, żeby ulżyć ciasnej pozycji.', {
          attacks: [now('c3', 'd5', 'Skoczek atakuje skoczka d5.'), now('h4', 'e7', 'Goniec atakuje gońca e7.')],
        }),
        m('Bxe7', 'Wymieniasz gońce, zanim czarne zrobią to na swoich warunkach.', {
          instead: 'Cofnięcie na g3 zachowuje gońca, ale pozwala czarnym swobodnie zagrać c5.',
          alternatives: [alt('Bg3', 'Unika wymian i patrzy na c7.')],
          attacks: [now('e7', 'd8', 'Goniec atakuje hetmana, więc czarne muszą odbić.')],
        }),
        m('Qxe7', 'Czarne odbijają hetmanem i kończą rozwój.', { attacks: [now('c3', 'd5', 'Skoczek atakuje skoczka d5.')] }),
        m('Nxd5', 'Zmuszasz czarne do odbicia pionkiem, co zamyka przekątną b7.', {
          instead: 'Pozostawienie skoczka pozwoliłoby czarnym wybrać lepszy moment wymiany.',
          alternatives: [alt('Rc1', 'Najpierw linia c, wymiana później.')],
          attacks: [now('d5', 'e7', 'Skoczek atakuje hetmana.'), now('d5', 'c7', 'Skoczek atakuje też c7.')],
        }),
        m('exd5', 'Struktura jest ustalona, a goniec c8 odzyskuje przekątną.', {
          attacks: [],
          weak: [
            weak('c7', 'Pionek c7 stoi na otwartej linii c.'),
            weak('d5', 'Pionek d5 jest stały i trzeba go będzie bronić.'),
          ],
        }),
        m('Rc1', 'Zajmujesz otwartą linię c i hamujesz c5.', {
          instead: 'Rutynowa roszada pozwoliłaby na natychmiastowe c5.',
          alternatives: [alt('Be2', 'Spokojny rozwój, ale bez nacisku na c7.')],
          attacks: [now('c1', 'c7', 'Wieża atakuje pionka c7.')],
        }),
        m('Be6', 'Czarne bronią d5 i przygotowują c5.'),
        m('Qa4', 'Hetman utrudnia rozwój skoczka b8 i czeka na c5, by zagrać Ha3.', {
          instead: 'Hetman na c2 naciska na c7, ale nie przeszkadza w c5.',
          alternatives: [alt('Bd3', 'Prosty rozwój i szybka roszada.')],
          attacks: [now('c1', 'c7', 'Wieża atakuje c7.'), now('a4', 'a7', 'Hetman patrzy na a7, które broni wieża.')],
          note: 'Tak grał Fischer ze Spasskim w 1972 r.: po c5, Ha3 pionek c5 jest związany z hetmanem e7.',
        }),
      ],
    },
    {
      id: 'przyjety',
      name: 'Przyjęty: 2...dxc4',
      idea: 'Odzyskujesz c4, masz centrum i swobodny rozwój.',
      moves: [
        ...start,
        m('dxc4', 'Czarne biorą pionka, ale oddają centrum.', {
          attacks: [plan('f1', 'c4', 'Po ruchu e3 goniec zaatakuje i odzyska pionka c4.')],
          weak: [weak('c4', 'Pionka c4 nie da się na dłuższą metę utrzymać.')],
        }),
        m('Nf3', 'Zapobiegasz e5 i rozwijasz skoczka. Pionek c4 poczeka.', {
          instead: 'Ha4+ odzyskuje pionka, ale hetman wychodzi za wcześnie.',
          alternatives: [
            alt('e4', 'Ambitne pełne centrum, czarne odpowiadają e5 lub c5.'),
            alt('e3', 'Od razu atakuje c4, ale dopuszcza e5.'),
          ],
        }),
        m('Nf6', 'Czarne pilnują e4 i rozwijają się.'),
        m('e3', 'Otwierasz gońca, który od razu odzyska pionka.', {
          instead: 'Pogoń hetmanem za pionkiem kosztuje czas.',
          alternatives: [alt('Nc3', 'Gra na e4, ale czarne mogą spróbować utrzymać pionka przez a6 i b5.')],
          attacks: [now('f1', 'c4', 'Goniec atakuje pionka c4.')],
        }),
        m('e6', 'Czarne szykują c5. Obrona pionka przez b5 osłabiłaby je po a4.'),
        m('Bxc4', 'Materiał jest równy, a goniec stoi na świetnym polu.', {
          instead: 'Dalsza zwłoka pozwoliłaby czarnym umocnić pionka c4.',
          attacks: [now('c4', 'e6', 'Goniec naciska na e6. Po d5 ta przekątna może się otworzyć.')],
          weak: [weak('e6', 'Pionek e6 zatrzymuje gońca. Przełom d5 uderza właśnie w niego.')],
        }),
        m('c5', 'Czarne uderzają w Twoje centrum.', {
          attacks: [now('d4', 'c5', 'Pionek może zbić na c5.'), now('c4', 'e6', 'Goniec naciska na e6.')],
        }),
        m('O-O', 'Król jest bezpieczny. Teraz otwarcie centrum będzie na Twoją korzyść.', {
          instead: 'Bicie na c5 oddaje centrum i ułatwia rozwój gońcowi f8.',
          alternatives: [alt('Qe2', 'Najpierw hetman, z planem Wd1.')],
        }),
        m('a6', 'Czarne szykują b5 z atakiem na gońca.'),
        m('Qe2', 'Hetman wspiera e4 i zwalnia d1 dla wieży.', {
          instead: 'Hetman na linii d stałby naprzeciw hetmana czarnych i prosił o wymianę.',
          alternatives: [
            alt('a4', 'Powstrzymuje b5, ale osłabia pole b4.'),
            alt('Bb3', 'Z góry schodzi spod uderzenia b5.'),
          ],
        }),
        m('b5', 'Czarne zyskują przestrzeń i przekątną dla gońca.'),
        m('Bb3', 'Goniec zostaje na przekątnej do e6.', {
          instead: 'Na d3 goniec patrzy na h7, ale przestaje wspierać d5.',
          alternatives: [alt('Bd3', 'Wspiera e4 zamiast d5.')],
          attacks: [now('b3', 'e6', 'Goniec naciska na e6.'), now('d4', 'c5', 'Pionek może zbić na c5.')],
          weak: [
            weak('e6', 'Cel przełomu d5.'),
            weak('b5', 'Pionek b5 można podważyć ruchem a4.'),
          ],
        }),
        m('Bb7', 'Goniec zajmuje długą przekątną i pilnuje d5 oraz e4.'),
        m('Rd1', 'Wieża staje naprzeciw hetmana i wspiera d5.', {
          instead: 'Wieża na e1 pomaga w e4, ale nie robi wrażenia na hetmanie d8.',
          alternatives: [alt('a4', 'Od razu podważa b5.')],
          attacks: [
            plan('d1', 'd8', 'Gdy linia d się otworzy, wieża uderzy na hetmana.'),
            now('b3', 'e6', 'Goniec naciska na e6.'),
          ],
        }),
        m('Nbd7', 'Czarne kończą rozwój skoczka i bronią c5.'),
        m('Nc3', 'Trzeci uczestnik przełomu: skoczek kontroluje d5 i e4.', {
          instead: 'Natychmiastowe d5 bez skoczka jest słabiej wsparte.',
          alternatives: [alt('a4', 'Najpierw wywołuje zamieszanie na skrzydle hetmańskim.')],
          attacks: [
            now('c3', 'b5', 'Skoczek naciska na b5.'),
            now('b3', 'e6', 'Goniec naciska na e6.'),
            plan('d1', 'd8', 'Po otwarciu linii d wieża uderzy na hetmana.'),
          ],
          note: 'Dalszy plan: d5! lub e4–e5, zanim czarne zroszują.',
        }),
      ],
    },
    {
      id: 'slowianska',
      name: 'Słowiańska: 2...c6',
      idea: 'Odzyskujesz c4 i przygotowujesz e4 przeciw solidnej obronie.',
      moves: [
        ...start,
        m('c6', 'Czarne bronią d5, a goniec c8 zostaje wolny.'),
        m('Nf3', 'Rozwijasz się i zapobiegasz e5.', {
          instead: 'Na pośpieszne e4 czarne biją i łatwo wyrównują.',
          alternatives: [
            alt('Nc3', 'Też dobre, nieco inna kolejność ruchów.'),
            alt('cxd5', 'Wariant wymienny: symetryczny i spokojny.'),
          ],
        }),
        m('Nf6', 'Czarne bronią d5 drugi raz.'),
        m('Nc3', 'Zwiększasz nacisk na d5.', {
          instead: 'Gf4 zostawia c4 bez wsparcia, więc dxc4 staje się nieprzyjemne.',
          alternatives: [alt('e3', 'Broni c4, ale zamyka gońca c1.')],
          attacks: [now('c4', 'd5', 'Pionek atakuje d5.'), now('c3', 'd5', 'Skoczek atakuje d5.')],
        }),
        m('dxc4', 'Teraz czarne biją i grożą utrzymaniem pionka ruchem b5.', {
          attacks: [plan('f1', 'c4', 'Po e3 goniec odzyska pionka.')],
          weak: [weak('c4', 'Pionek c4 odpadnie, jeśli nie dopuścisz do b5.')],
        }),
        m('a4', 'Zatrzymujesz b5, więc pionek c4 straci oparcie.', {
          instead: 'Po e3 czarne zagrają b5 i zatrzymają pionka.',
          alternatives: [alt('e4', 'Prawdziwy gambit: centrum za pionka po b5.')],
        }),
        m('Bf5', 'Goniec wychodzi przed e6 i pilnuje e4. To duma obrony słowiańskiej.'),
        m('e3', 'Teraz spokojnie odzyskujesz c4.', {
          instead: 'e4 jest niemożliwe, bo czarne kontrolują to pole gońcem i skoczkiem.',
          alternatives: [alt('Ne5', 'Skoczek sam atakuje c4 i szykuje f3 z e4.')],
          attacks: [now('f1', 'c4', 'Goniec atakuje pionka c4.')],
        }),
        m('e6', 'Czarne otwierają drogę gońcowi f8.'),
        m('Bxc4', 'Pionek odzyskany, a goniec stoi aktywnie.', {
          instead: 'Bez bicia czarne mogłyby jeszcze umocnić pionka.',
          attacks: [now('c4', 'e6', 'Goniec naciska na e6.')],
          weak: [weak('b7', 'Po wyjściu gońca z c8 pionek b7 bywa łatwym celem dla hetmana na b3.')],
        }),
        m('Bb4', 'Goniec naciska na skoczka c3 i utrudnia e4.'),
        m('O-O', 'Zdejmujesz związanie skoczka i zabezpieczasz króla.', {
          instead: 'Odpędzanie gońca ruchem Sa2 cofa skoczka z dobrego pola.',
        }),
        m('O-O', 'Obie strony są gotowe do walki o e4.'),
        m('Qe2', 'Hetman przygotowuje e4, najważniejszy ruch w tej strukturze.', {
          instead: 'Hetman na c2 jest niemożliwy, bo goniec f5 go zbije.',
          alternatives: [alt('Nh4', 'Atakuje gońca f5 i chce go wymienić.')],
        }),
        m('Nbd7', 'Czarne kończą rozwój i szykują e5 lub c5.'),
        m('e4', 'Zdobywasz pełne centrum z tempem na gońcu.', {
          instead: 'Bez e4 czarne zagrałyby e5 i całkowicie się uwolniły.',
          alternatives: [alt('Nh4', 'Pogoń za gońcem przed e4.')],
          attacks: [now('e4', 'f5', 'Pionek atakuje gońca f5.')],
          note: 'Bicie Gxc3, bxc3 Sxe4 daje Ci Ga3 i silną parę gońców za pionka.',
        }),
        m('Bg6', 'Goniec się cofa, ale wciąż patrzy na e4.'),
        m('Bd3', 'Wspierasz e4. Masz przestrzeń, a czarne solidną pozycję.', {
          instead: 'Pchnięcie e5 oddaje pole d5 skoczkowi i odsłania gońca g6.',
          alternatives: [alt('Rd1', 'Wspiera d4 i pozwala czarnym zbić na c3.')],
          attacks: [plan('d3', 'g6', 'Po e5 goniec stanie naprzeciw gońca g6, zwykle dochodzi do wymiany.')],
          weak: [weak('b7', 'Pionka b7 nie broni już goniec c8.')],
          note: 'Dalszy plan: Gf4, potem e5 w dobrym momencie.',
        }),
      ],
    },
    {
      id: 'wymienny',
      name: 'Wymienny: 4.cxd5',
      idea: 'Jasna struktura i dwa plany: f3 z e4 albo atak pionkiem b.',
      moves: [
        ...start,
        e6,
        nc3,
        nf6,
        m('cxd5', 'Ustalasz strukturę: Ty masz większość w centrum, czarne na skrzydle hetmańskim.', {
          instead: 'Napięcie można utrzymać, ale wymiana daje prosty i długotrwały plan.',
          alternatives: [
            alt('Bg5', 'Główna linia: utrzymuje napięcie w centrum.'),
            alt('Nf3', 'Elastyczny rozwój.'),
          ],
          attacks: [now('d5', 'e6', 'Pionek atakuje e6, więc czarne muszą odbić.')],
          weak: [weak('e6', 'Pionek e6 musi odbić na d5 i ustali strukturę.')],
        }),
        m('exd5', 'Czarne odbijają pionkiem. Goniec c8 jest teraz wolny.', {
          attacks: [now('c3', 'd5', 'Skoczek naciska na d5.')],
          weak: [weak('d5', 'Pionek d5 jest stały i będzie wymagał obrony.')],
        }),
        m('Bg5', 'Związujesz skoczka broniącego d5.', {
          instead: 'Najpierw e3 zamknęłoby gońca c1.',
          alternatives: [alt('Nf3', 'Pozwala jednak czarnym łatwo wyjść gońcem na f5 po c6.')],
          attacks: [now('g5', 'f6', 'Goniec wiąże skoczka f6.'), now('c3', 'd5', 'Skoczek naciska na d5.')],
        }),
        m('Be7', 'Czarne zdejmują związanie.', {
          attacks: [now('g5', 'f6', 'Goniec naciska na skoczka f6.'), now('c3', 'd5', 'Skoczek naciska na d5.')],
        }),
        m('e3', 'Umacniasz d4 i przygotowujesz gońca na d3.', {
          instead: 'Brak e3 zostawia skrzydło królewskie bez rozwoju.',
          alternatives: [alt('Qc2', 'Od razu utrudnia czarnym Gf5.')],
        }),
        m('c6', 'Czarne umacniają d5, bo c5 osłabiłoby pionka.'),
        m('Bd3', 'Goniec zajmuje najlepszą przekątną i zabiera pole f5.', {
          instead: 'Na e2 goniec nie przeszkadza czarnym w rozwoju gońca c8.',
          alternatives: [alt('Qc2', 'Inna kolejność tego samego planu.')],
          attacks: [now('d3', 'h7', 'Goniec celuje w h7.'), now('g5', 'f6', 'Goniec naciska na skoczka f6, obrońcę h7.')],
          weak: [weak('h7', 'Pole h7 to cel, zwłaszcza po roszadzie czarnych.')],
        }),
        m('O-O', 'Czarne roszują właśnie tam, gdzie patrzy Twój goniec.'),
        m('Qc2', 'Hetman ustawia się za gońcem i zwiększa nacisk na h7.', {
          instead: 'Hetman na f3 blokuje skoczka i plan z f3.',
          alternatives: [alt('Nge2', 'Najpierw rozwój, z tym samym planem f3 i e4.')],
          attacks: [
            now('d3', 'h7', 'Goniec atakuje h7.'),
            plan('c2', 'h7', 'Hetman stoi za gońcem na tej samej przekątnej.'),
            now('g5', 'f6', 'Goniec naciska na skoczka broniącego h7.'),
          ],
          weak: [weak('h7', 'Pionka h7 bronią król i skoczek f6. Jeśli skoczek odejdzie, h7 upadnie.')],
        }),
        m('Nbd7', 'Czarne wspierają skoczka f6.'),
        m('Nge2', 'Skoczek celowo nie idzie na f3, żeby można było zagrać f3 i e4.', {
          instead: 'Długa roszada od razu to ostra gra na przeciwnych skrzydłach.',
          alternatives: [alt('Nf3', 'Klasycznie: prowadzi do ataku pionkiem b, tzw. ataku mniejszości.')],
        }),
        m('Re8', 'Wieża zajmuje linię e i robi miejsce skoczkowi na f8.', {
          weak: [weak('h7', 'Pionka h7 bronią tylko król i skoczek f6.')],
        }),
        m('O-O', 'Król jest bezpieczny i możesz ruszyć centrum.', {
          alternatives: [alt('O-O-O', 'Ostrzejsze: atak pionkami g i h na króla czarnych.')],
          instead: 'Zagranie f3 przed roszadą osłabia e3, gdy wieża stoi na e8.',
        }),
        m('Nf8', 'Skoczek broni h7, przez co bezpośredni atak nie wystarczy.', {
          attacks: [now('g5', 'f6', 'Goniec naciska na skoczka f6.'), now('c3', 'd5', 'Skoczek naciska na d5.')],
          weak: [weak('d5', 'Po przygotowaniu e4 pionek d5 znajdzie się pod dużym naciskiem.')],
        }),
        m('f3', 'Przygotowujesz e4 z szerokim centrum. Zabierasz też skoczkowi pola e4 i g4.', {
          instead: 'Natychmiastowe e4 pozwala czarnym uprościć grę przez dxe4.',
          alternatives: [
            alt('Rab1', 'Atak mniejszości: plan b4–b5 przeciw pionkowi c6.'),
            alt('Rae1', 'Dodatkowo wspiera e4 przed f3.'),
          ],
          note: 'Dalszy plan: Wad1, Gh4–f2 i dopiero potem e4.',
        }),
      ],
    },
  ],
}
