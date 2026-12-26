import { alt, m, now, plan, weak } from './helpers'
import type { Move, Opening } from './types'

const start: Move[] = [
  m('e4', 'Zajmujesz centrum i otwierasz drogę gońcowi f1 oraz hetmanowi.', {
    instead: 'Ruchy skrajnymi pionkami nie walczą o centrum.',
    alternatives: [alt('d4', 'Równie dobre pole w centrum, ale inne debiuty, np. gambit hetmański.')],
  }),
  m('e5', 'Czarne odpowiadają symetrycznie i zajmują centrum.'),
  m('Nf3', 'Rozwijasz skoczka z atakiem na e5.', {
    instead: 'Wczesny hetman na h5 też atakuje e5, ale czarne odpędzą go z tempem.',
    alternatives: [alt('Nc3', 'Partia wiedeńska: bez bezpośredniej groźby, z pomysłem f4.')],
    attacks: [now('f3', 'e5', 'Skoczek atakuje niebronionego pionka e5.')],
    weak: [weak('e5', 'Pionek e5 to cel całej partii hiszpańskiej.')],
  }),
  m('Nc6', 'Skoczek broni e5 i kontroluje d4.', {
    attacks: [now('f3', 'e5', 'Skoczek naciska na e5.')],
    weak: [weak('e5', 'Pionek e5 trzyma się tylko dzięki skoczkowi c6.')],
  }),
  m('Bb5', 'Naciskasz na skoczka c6, czyli jedynego obrońcę e5. To główna idea debiutu.', {
    instead: 'Na e2 goniec nie wywiera żadnego nacisku.',
    alternatives: [
      alt('Bc4', 'Partia włoska: goniec celuje w f7.'),
      alt('d4', 'Partia szkocka: szybkie otwarcie centrum.'),
    ],
    attacks: [
      now('b5', 'c6', 'Goniec atakuje obrońcę pionka e5.'),
      now('f3', 'e5', 'Skoczek czeka, aż e5 straci obronę.'),
    ],
    weak: [
      weak('e5', 'Pionek zależy od skoczka c6.'),
      weak('c6', 'Skoczek c6 jest obrońcą, którego możesz usunąć.'),
    ],
  }),
]

const a6 = m('a6', 'Czarne pytają gońca o zamiary: bije na c6 czy się cofa.')

const ba4 = m('Ba4', 'Utrzymujesz nacisk na c6 i zachowujesz silnego gońca.', {
  instead: 'Cofnięcie na c4 oddaje nacisk, a czarne zyskały darmowy ruch a6.',
  alternatives: [alt('Bxc6', 'Wariant wymienny: psujesz strukturę pionków kosztem pary gońców.')],
  attacks: [
    now('a4', 'c6', 'Goniec nadal atakuje obrońcę e5.'),
    now('f3', 'e5', 'Skoczek czeka na okazję, by zbić e5.'),
  ],
})

const nf6 = m('Nf6', 'Czarne rozwijają skoczka i atakują e4.')

const oo = m('O-O', 'Roszujesz, bo pionek e4 jest obroniony pośrednio: po biciu masz We1 lub d4.', {
  instead: 'Sc3 broni e4, ale blokuje pionka c, który przyda się na c3.',
  alternatives: [alt('d3', 'Spokojna obrona e4. Unikasz wariantów z biciem na e4.')],
})

export const spanish: Opening = {
  id: 'hiszpanska',
  name: 'Partia hiszpańska',
  side: 'w',
  styles: ['calm'],
  intro: 'Długotrwały nacisk na skoczka c6 i pionka e5.',
  approach:
    'Nie szukasz szybkiego mata. Stopniowo zwiększasz nacisk na centrum, budujesz c3 i d4, a potem przenosisz figury na skrzydło królewskie.',
  focus: ['Pionek e5 i jego obrońca na c6.', 'Przygotowanie d4 przez c3 i We1.', 'Zachowanie gońca na przekątnej a2–g8 lub b1–h7.'],
  ownPlan: 'Roszada, We1, c3, h3, d4, a potem Sbd2–f1–g3 z grą na skrzydle królewskim.',
  opponentPlan: 'Czarne zdobywają miejsce na skrzydle hetmańskim przez b5 i c5 albo szybko uderzają w centrum: Sxe4 lub d5.',
  mistakes: [
    'Zbyt wczesne bicie na c6 z myślą o wygraniu pionka e5: czarne odzyskują go przez Hd4.',
    'Pozwolenie na Gg4 tuż przed zagraniem d4.',
    'Zamknięcie własnego gońca na b3 i utrata go po Sa5.',
  ],
  lines: [
    {
      id: 'glowna',
      name: 'Główna: zamknięta 9.h3',
      idea: 'Powolne budowanie centrum i manewry figurami.',
      moves: [
        ...start,
        a6,
        ba4,
        nf6,
        oo,
        m('Be7', 'Czarne wybierają solidny wariant: chcą spokojnie zroszować.', {
          note: 'Teraz e4 jest naprawdę zagrożone, więc czas go obronić.',
        }),
        m('Re1', 'Wieża broni e4 i naciska na linię e. Teraz grozi bicie na c6 i potem na e5.', {
          instead: 'Sc3 pozwala na b5 i d6, a pionek c nie może wejść na c3.',
          alternatives: [
            alt('d3', 'Cichy wariant: mocne e4, d4 później.'),
            alt('Bxc6', 'Opóźniona wymiana, gdy skoczek stoi już na f6.'),
          ],
        }),
        m('b5', 'Czarne usuwają nacisk na c6 i zyskują miejsce.'),
        m('Bb3', 'Goniec przechodzi na przekątną do f7. Nadal jest aktywny.', {
          attacks: [
            now('b3', 'f7', 'Goniec celuje teraz w f7.'),
            now('f3', 'e5', 'Skoczek naciska na e5.'),
          ],
          weak: [weak('f7', 'Pionka f7 broni tylko król.'), weak('b5', 'Wysunięty pionek b5 można podważyć ruchem a4.')],
        }),
        m('d6', 'Czarne bronią e5 na stałe i otwierają drogę gońcowi c8.'),
        m('c3', 'Przygotowujesz d4 i robisz gońcowi pole c2 na wypadek Sa5.', {
          instead: 'Natychmiastowe d4 to pułapka: Sxd4, Sxd4 exd4, a po Hxd4? czarne łapią gońca przez c5 i c4.',
          alternatives: [alt('h3', 'Od razu zapobiega Gg4, ale Sa5 wymieni gońca b3.')],
        }),
        m('O-O', 'Czarne kończą roszadę. To podstawowa pozycja hiszpańskiej.', {
          weak: [weak('b5', 'Wysunięty pionek b5 można podważyć ruchem a4.')],
        }),
        m('h3', 'Zapobiegasz Gg4, bo związany skoczek nie mógłby wspierać d4.', {
          instead: 'Po natychmiastowym d4 czarne zagrają Gg4 i będą naciskać na centrum.',
          alternatives: [
            alt('d4', 'Grywalne od razu, ale trzeba liczyć się z Gg4.'),
            alt('d3', 'Skromniejsza wersja bez d4.'),
          ],
        }),
        m('Na5', 'Wariant Czigorina: skoczek goni gońca i robi miejsce pionkowi c.', {
          weak: [weak('a5', 'Skoczek na brzegu zyskał tempo, ale musi jeszcze wrócić do gry.')],
        }),
        m('Bc2', 'Ratujesz gońca. Z c2 broni e4 i patrzy w stronę króla czarnych.', {
          instead: 'Oddanie gońca za skoczka pozbawia Cię najważniejszej figury ataku.',
          attacks: [
            plan('c2', 'h7', 'Za pionkiem e4 goniec celuje w h7. Po otwarciu centrum to główny atak.'),
            now('f3', 'e5', 'Skoczek naciska na e5.'),
          ],
        }),
        m('c5', 'Czarne zdobywają miejsce i zwiększają kontrolę nad d4.'),
        m('d4', 'Cel całego przygotowania: zajmujesz centrum z naciskiem na dwa pionki.', {
          instead: 'Dalsze czekanie pozwoliłoby czarnym swobodnie rozwinąć grę hetmańską.',
          alternatives: [alt('d3', 'Bezpieczniej, ale bez walki o przewagę w centrum.')],
          attacks: [
            now('d4', 'e5', 'Pionek atakuje e5 razem ze skoczkiem.'),
            now('d4', 'c5', 'Pionek atakuje też c5.'),
            plan('c2', 'h7', 'Goniec czeka na otwarcie przekątnej do h7.'),
          ],
          weak: [weak('e5', 'Na e5 naciskają teraz skoczek i pionek.')],
        }),
        m('Qc7', 'Hetman broni e5 i ustawia się na linii c.'),
        m('Nbd2', 'Ostatni skoczek dołącza: droga prowadzi przez f1 na g3 lub e3.', {
          instead: 'Zamknięcie centrum przez d5 już teraz zdejmuje napięcie, które działa na Twoją korzyść.',
          alternatives: [alt('d5', 'Zamyka centrum i daje przestrzeń, ale gra robi się powolna.')],
          note: 'Dalszy plan: Sf1–g3 i gra na polu f5.',
        }),
      ],
    },
    {
      id: 'berlinska',
      name: 'Berlińska: 3...Sf6',
      idea: 'Wymiana hetmanów i końcówka z lepszą strukturą pionków.',
      moves: [
        ...start,
        m('Nf6', 'Czarne pomijają a6 i od razu atakują e4. To bardzo solidna obrona.'),
        m('O-O', 'Roszujesz i pozwalasz zbić e4, bo odzyskasz materiał.', {
          instead: 'Bicie na c6 i potem na e5 nie wygrywa pionka, bo czarne odbiorą e4.',
          alternatives: [alt('d3', 'Dziś bardzo popularne: omija końcówkę berlińską.')],
        }),
        m('Nxe4', 'Czarne biorą pionka, ale ich król zostaje w centrum.', { weak: [weak('e5', 'Pionek e5 stoi na linii, którą za chwilę otworzysz.')] }),
        m('d4', 'Otwierasz centrum przeciw niezroszowanemu królowi.', {
          instead: 'Powolna gra pozwoli czarnym zagrać Ge7 i roszadę z dobrym pionkiem.',
          alternatives: [alt('Re1', 'Prostsze: atak na skoczka i szybki odzysk pionka e5.')],
          attacks: [
            now('d4', 'e5', 'Pionek atakuje e5.'),
            now('f3', 'e5', 'Skoczek również atakuje e5.'),
            now('b5', 'c6', 'Goniec atakuje obrońcę e5.'),
          ],
        }),
        m('Nd6', 'Skoczek wraca z atakiem na gońca b5.'),
        m('Bxc6', 'Bijesz, zanim stracisz gońca, i psujesz strukturę czarnych.', {
          instead: 'Cofnięcie gońca na a4 pozwala czarnym zagrać e4 i utrzymać pionka.',
          alternatives: [alt('dxe5', 'Poświęca chwilowo gońca: po Sxb5 grasz a4 i odzyskujesz figurę.')],
          attacks: [now('f3', 'e5', 'Skoczek atakuje e5, który stracił obrońcę.'), now('d4', 'e5', 'Pionek także atakuje e5.')],
        }),
        m('dxc6', 'Czarne odbijają pionkiem d i otwierają drogę gońcowi c8.', {
          weak: [weak('c6', 'Zdwojone pionki na linii c utrudnią czarnym stworzenie wolnego pionka w końcówce.')],
        }),
        m('dxe5', 'Odzyskujesz pionka z atakiem na skoczka.', {
          instead: 'Bicie skoczkiem nie zyskuje tempa, a pionek na e5 daje Ci przestrzeń.',
          attacks: [now('e5', 'd6', 'Pionek atakuje skoczka d6.')],
        }),
        m('Nf5', 'Skoczek ucieka na aktywne pole i odsłania linię d.', {
          attacks: [now('d1', 'd8', 'Hetmany stoją naprzeciw siebie, możesz je wymienić.')],
        }),
        m('Qxd8+', 'Po wymianie król czarnych traci prawo do roszady.', {
          instead: 'Ucieczka hetmanem na e2 daje czarnym czas na wygodny rozwój przez Sd4.',
          attacks: [now('d8', 'e8', 'Szach zmusza króla do odbicia.')],
        }),
        m('Kxd8', 'Wymuszone. Król zostaje w centrum, a wieże będą mieć kłopot ze współpracą.', {
          attacks: [],
          weak: [
            weak('d8', 'Król bez roszady przeszkadza własnym wieżom.'),
            weak('c6', 'Zdwojone pionki c: Twoja przewaga 4 na 3 na skrzydle królewskim może dać wolnego pionka.'),
          ],
        }),
        m('Nc3', 'Rozwijasz skoczka, zwykle z planem Se4 lub Se2.', {
          instead: 'Natychmiastowe e6 oddaje pionka bez wystarczającej rekompensaty.',
          alternatives: [
            alt('h3', 'Najpierw przygotowuje g4 i odpędzenie skoczka f5.'),
            alt('Rd1+', 'Zmusza króla do ruchu, który i tak chciał zrobić.'),
          ],
        }),
        m('Ke8', 'Król schodzi z linii d, zanim wejdzie na nią wieża.', {
          weak: [
            weak('e8', 'Król wciąż blokuje współpracę wież.'),
            weak('c6', 'Zdwojone pionki c są trwałą słabością w końcówce.'),
          ],
        }),
        m('h3', 'Zabierasz pole g4 i przygotowujesz g4, które odpędza skoczka.', {
          instead: 'Pośpieszne g4 osłabiłoby króla i pionki przed ich wsparciem.',
          alternatives: [alt('Ne4', 'Centralizuje skoczka i wspiera e5–e6.')],
          attacks: [],
        }),
        m('h5', 'Czarne powstrzymują g4 i utrzymują skoczka na f5.'),
        m('Bf4', 'Rozwijasz gońca i umacniasz pionka e5.', {
          instead: 'Na g5 goniec jest aktywny, ale czarne łatwo zaproponują wymianę przez Ge7.',
          alternatives: [alt('Rd1', 'Najpierw zajmuje otwartą linię d.')],
          attacks: [plan('f4', 'c7', 'Po ruchu e6 goniec zaatakuje pionka c7.')],
          weak: [weak('c7', 'Pionek c7 stanie się celem, gdy otworzysz przekątną gońca.'), weak('e8', 'Król wciąż blokuje współpracę wież.')],
        }),
        m('Be7', 'Czarne rozwijają gońca i chcą połączyć figury.'),
        m('Rad1', 'Wieża zajmuje jedyną otwartą linię.', {
          instead: 'Wieża na e1 wspiera e5, ale oddaje czarnym linię d.',
          alternatives: [alt('Ne2', 'Skoczek kieruje się na g3 lub d4.')],
          note: 'Dalszy plan: przygotować e6 oraz marsz pionków na skrzydle królewskim.',
        }),
      ],
    },
    {
      id: 'wymienna',
      name: 'Wymienna: 4.Gxc6',
      idea: 'Psujesz strukturę pionków i dążysz do korzystnej końcówki.',
      moves: [
        ...start,
        a6,
        m('Bxc6', 'Oddajesz gońca za trwałą wadę: zdwojone pionki czarnych.', {
          instead: 'Nie chodzi o wygranie e5. Chodzi o lepszą końcówkę.',
          alternatives: [alt('Ba4', 'Główna linia: zachowuje gońca i nacisk.')],
          attacks: [now('f3', 'e5', 'Skoczek atakuje e5, który stracił obrońcę.')],
        }),
        m('dxc6', 'Czarne otwierają linie dla hetmana i gońca. Dostają parę gońców.', {
          weak: [
            weak('c6', 'Zdwojone pionki c: w czystej końcówce pionkowej to Twój atut.'),
            weak('e5', 'Pionek nie ma obrońcy, ale bicie od razu nic nie daje.'),
          ],
        }),
        m('O-O', 'Roszujesz i teraz naprawdę grozisz biciem na e5.', {
          instead: 'Sxe5 od razu to błąd: Hd4 atakuje skoczka i e4, więc czarne odzyskują pionka.',
          alternatives: [
            alt('d4', 'Natychmiastowe przejście do końcówki, także poprawne.'),
            alt('Nc3', 'Spokojny rozwój z obroną e4.'),
          ],
        }),
        m('f6', 'Czarne solidnie bronią e5.', {
          attacks: [now('f3', 'e5', 'Skoczek naciska na e5, ale pionka broni już f6.')],
          weak: [weak('c6', 'Zdwojone pionki c to trwała słabość.')] }),
        m('d4', 'Wymieniasz pionka d i zyskujesz przewagę liczebną na skrzydle królewskim.', {
          instead: 'd3 jest zbyt bierne: para gońców czarnych zyskałaby czas.',
          attacks: [now('d4', 'e5', 'Pionek atakuje e5 razem ze skoczkiem.'), now('f3', 'e5', 'Skoczek też atakuje e5.')],
        }),
        m('exd4', 'Czarne biją, bo Gg4 z utrzymaniem e5 jest bardziej ryzykowne.', { attacks: [now('f3', 'd4', 'Możesz odbić skoczkiem.')] }),
        m('Nxd4', 'Odbijasz skoczkiem. Masz cztery pionki przeciw trzem na skrzydle królewskim.', {
          alternatives: [alt('Qxd4', 'Od razu proponuje wymianę hetmanów, lecz skoczek zostaje na f3.')],
          instead: 'Oddanie pionka d4 nie ma tu żadnego uzasadnienia.',
          attacks: [now('d4', 'c6', 'Skoczek patrzy na c6, ale pionka broni b7.')],
        }),
        m('c5', 'Czarne odpędzają skoczka i otwierają linię d.', {
          weak: [weak('c5', 'Pionek c5 wysunął się i będzie celem skoczka oraz gońca.')],
        }),
        m('Nb3', 'Skoczek atakuje c5 i schodzi z drogi hetmanowi.', {
          instead: 'Na f3 skoczek byłby bezpieczny, ale nie naciskałby na c5.',
          alternatives: [alt('Ne2', 'Elastyczniejsze: skoczek może iść na f4 lub c3.')],
          attacks: [now('b3', 'c5', 'Skoczek atakuje pionka c5.')],
        }),
        m('Qxd1', 'Czarne wymieniają hetmany, licząc na parę gońców.'),
        m('Rxd1', 'Odbijasz i zajmujesz otwartą linię d z tempem rozwoju.', {
          instead: 'To jedyne sensowne odbicie, bo innej figury na d1 nie skierujesz.',
        }),
        m('Bg4', 'Goniec atakuje wieżę i prowokuje f3.'),
        m('f3', 'Odpędzasz gońca i wzmacniasz e4.', {
          instead: 'Odejście wieżą oddaje linię d i tempo.',
          alternatives: [alt('Rd3', 'Wieża pozostaje aktywna, ale może przeszkadzać pionkom.')],
          attacks: [now('f3', 'g4', 'Pionek atakuje gońca g4.'), now('b3', 'c5', 'Skoczek atakuje c5.')],
        }),
        m('Be6', 'Goniec wraca na dobrą przekątną.', { attacks: [now('b3', 'c5', 'Skoczek atakuje c5.')] }),
        m('Nc3', 'Rozwijasz skoczka i przygotowujesz Sd5.', {
          instead: 'Bicie na c5 oddaje skoczka, bo pionka broni goniec f8.',
          alternatives: [alt('Be3', 'Od razu zwiększa nacisk na c5.')],
        }),
        m('Bd6', 'Czarne rozwijają gońca i szykują długą roszadę.'),
        m('Be3', 'Drugi atak na c5. Czarne muszą go obronić, najczęściej przez b6.', {
          instead: 'Pchnięcie e5 za wcześnie: czarne biją i aktywują gońce.',
          alternatives: [alt('a4', 'Najpierw zdobywa miejsce i szykuje a5.')],
          attacks: [now('e3', 'c5', 'Goniec atakuje c5.'), now('b3', 'c5', 'Skoczek także atakuje c5.')],
          weak: [weak('c5', 'Dwa ataki na pionka, którego nie może już wesprzeć pionek d.')],
          note: 'Dalszy plan: a4–a5 oraz ruszenie większości pionków na skrzydle królewskim.',
        }),
      ],
    },
    {
      id: 'otwarta',
      name: 'Otwarta: 5...Sxe4',
      idea: 'Czarne są aktywne, a Ty atakujesz ich centrum d5 i e4.',
      moves: [
        ...start,
        a6,
        ba4,
        nf6,
        oo,
        m('Nxe4', 'Czarne biorą pionka, żeby zyskać swobodę dla figur.'),
        m('d4', 'Otwierasz centrum, zanim czarne zroszują.', {
          instead: 'Zbyt wolny ruch pozwala czarnym zatrzymać pionka.',
          alternatives: [alt('Re1', 'Odzyskuje pionka, ale Sc5 atakuje gońca a4 i czarne łatwo wyrównują.')],
          attacks: [
            now('d4', 'e5', 'Pionek atakuje e5.'),
            now('f3', 'e5', 'Skoczek również atakuje e5.'),
            now('a4', 'c6', 'Goniec atakuje obrońcę e5.'),
          ],
        }),
        m('b5', 'Czarne odpędzają gońca, zanim zagrają d5.'),
        m('Bb3', 'Goniec przechodzi na przekątną do f7 i d5.', {
          instead: 'Pozostawiony goniec zostałby po prostu zbity.',
          attacks: [now('b3', 'f7', 'Goniec celuje w f7.'), now('d4', 'e5', 'Pionek atakuje e5.')],
          weak: [weak('f7', 'Król czarnych wciąż stoi w centrum i sam broni f7.')],
        }),
        m('d5', 'Czarne umacniają skoczka e4 i zasłaniają gońca.', {
          attacks: [now('d4', 'e5', 'Pionek atakuje e5.'), now('f3', 'e5', 'Skoczek też atakuje e5.'), now('b3', 'd5', 'Goniec naciska na d5.')],
          weak: [weak('d5', 'Pionek d5 musi utrzymać skoczka e4 i zatrzymać gońca b3.')],
        }),
        m('dxe5', 'Odzyskujesz pionka i zdobywasz przestrzeń.', {
          instead: 'Bicie skoczkiem oddaje silną figurę i ułatwia grę czarnym.',
          alternatives: [alt('Nxe5', 'Grywalne, ale prowadzi do wymian i równej pozycji.')],
          attacks: [now('b3', 'd5', 'Goniec atakuje d5.'), now('d1', 'd5', 'Hetman również atakuje d5.')],
        }),
        m('Be6', 'Goniec broni d5. To podstawowa pozycja wariantu otwartego.'),
        m('c3', 'Dajesz gońcowi pole c2 i kontrolujesz d4.', {
          instead: 'Bez tego Sa5 lub Sc5 wymieni Twojego cennego gońca.',
          alternatives: [
            alt('Nbd2', 'Od razu atakuje skoczka e4.'),
            alt('Qe2', 'Szykuje Wd1 i nacisk na d5.'),
          ],
        }),
        m('Bc5', 'Aktywny goniec patrzy na f2.'),
        m('Nbd2', 'Pytasz najlepszą figurę czarnych: wymiana czy odwrót?', {
          instead: 'Wieża na e1 pozwoliłaby na uderzenie Gxf2+.',
          alternatives: [alt('Qe2', 'Naciska na e4 z innej strony, ale osłabia nacisk na d5.')],
          attacks: [now('d2', 'e4', 'Skoczek atakuje skoczka e4.'), now('b3', 'd5', 'Goniec naciska na d5, obrońcę skoczka.')],
          weak: [weak('e4', 'Skoczek e4 jest aktywny, ale opiera się tylko na pionku d5.'), weak('d5', 'Usunięcie d5 podkopie skoczka e4.')],
        }),
        m('O-O', 'Czarne chowają króla i wspierają f7.'),
        m('Bc2', 'Drugi atak na e4, a goniec otwiera sobie drogę do h7.', {
          instead: 'Bicie na e4 od razu wzmacnia pionki czarnych i odsłania linię d.',
          alternatives: [alt('Nxe4', 'Prościej, ale po dxe4 czarne zyskują tempo na skoczku f3.')],
          attacks: [
            now('c2', 'e4', 'Goniec atakuje skoczka e4.'),
            now('d2', 'e4', 'Skoczek także atakuje e4.'),
            plan('c2', 'h7', 'Po zniknięciu skoczka e4 goniec patrzy prosto na h7.'),
          ],
          weak: [
            weak('e4', 'Skoczek jest atakowany dwa razy.'),
            weak('h7', 'Bez skoczka na f6 pole h7 broni tylko król.'),
          ],
          note: 'Uważaj na Sxf2 (wariant Dilwortha): czarne oddają dwie lekkie figury za wieżę i atak.',
        }),
      ],
    },
  ],
}
