# Dogs App

Projekt szkolny w React i TypeScript: katalog 20 ras psów z wyszukiwaniem, sortowaniem, filtrowaniem, szczegółami i ulubionymi. Interfejs jest w języku polskim. Dane znajdują się lokalnie w JSON, a ceny i wagi są orientacyjne.

## Uruchomienie

Wymagane są Node.js i npm zgodne z wersją Vite zapisaną w projekcie.

```sh
npm ci
npm run dev
```

Otwórz adres wypisany przez Vite w terminalu. Domyślnie jest to `http://localhost:5173`.

```sh
npm run lint
npm run build
npm run preview
```

- `lint` sprawdza kod za pomocą ESLint.
- `build` uruchamia TypeScript (`tsc -b`), a następnie tworzy wersję produkcyjną w `dist`.
- `preview` udostępnia wcześniej zbudowaną wersję produkcyjną lokalnie.

Aplikacja używa Vite, React, TypeScript, ESLint i React Router DOM. Stylizacja jest napisana w zwykłym CSS.

## Funkcjonalności

- `/` — strona główna i opis aplikacji.
- `/dogs` — 20 kart ras z nazwą, wagą, ceną i linkiem do szczegółów.
- Wyszukiwanie fragmentów nazw bez uwzględniania wielkości liter.
- Komunikat „Nie znaleziono żadnych ras” przy pustych wynikach.
- Sortowanie: kolejność danych, nazwa A–Z, cena rosnąco i cena malejąco.
- Wielkość: małe do 5 kg włącznie, średnie powyżej 5 do 10 kg włącznie, duże powyżej 10 kg.
- Wyszukiwanie, sortowanie i filtrowanie działają razem.
- `/dogs/:id` — nazwa, waga, cena, pełny opis, przycisk ulubionych i powrót do listy.
- Niepoprawny lub nieistniejący identyfikator wyświetla „Nie znaleziono rasy psa”.
- Dodawanie i usuwanie ulubionych, licznik na liście i zachowanie stanu między listą a szczegółami.
- Responsywna siatka kart oraz kontrolki dostosowane do telefonu.

Sortowanie i wielkość są zapisane w URL, np.:

```text
/dogs?sort=price-asc&size=small
```

`sort` przyjmuje `default`, `name-asc`, `price-asc`, `price-desc`. `size` przyjmuje `all`, `small`, `medium`, `large`. Brak lub niepoprawna wartość oznacza odpowiednio `default` albo `all`. Każdy parametr jest sprawdzany osobno. Zmiana kontrolki zachowuje pozostałe parametry adresu, również te niezwiązane z filtrami. Odświeżenie oraz otwarcie skopiowanego adresu odtwarzają ustawienia kontrolek.

Fraza wyszukiwania jest lokalnym stanem listy. Ulubione są lokalnym stanem sekcji psów: pozostają podczas przechodzenia między `/dogs` i `/dogs/:id`, ale resetują się po odświeżeniu dokumentu lub opuszczeniu sekcji psów, np. przejściu na stronę główną. Nie są zapisywane w localStorage.

## Struktura

```text
src/
  components/
    Navbar.tsx
    DogCard.tsx
  pages/
    Home.tsx
    Dogs.tsx
    DogDetails.tsx
  layouts/
    DogsLayout.tsx
  data/
    dogs.json
  types/
    Dog.ts
  App.tsx
  main.tsx
  index.css
```

`Dog` opisuje pola `id: number`, `name: string`, `weight: number`, `price: number` i `description: string`. `DogCard` otrzymuje obiekt tego typu przez props.

## Przepływ danych i hooki

### Lista ras

`Dogs` przechowuje wyłącznie frazę wyszukiwania w `useState`. Wartość pola `input` pochodzi ze stanu, a `onChange` aktualizuje ten stan, więc jest to kontrolowany input.

`useSearchParams` odczytuje ustawienia sortowania i wielkości z URL. Te same ustawienia nie są przechowywane dodatkowo w `useState`. `updateSearchParam` tworzy kopię bieżących parametrów przez `new URLSearchParams(searchParams)`, ustawia jeden parametr metodą `set()` i przekazuje kopię do `setSearchParams`.

Przy każdym renderowaniu lista jest obliczana w kolejności:

1. Oryginalne dane z `dogs.json`.
2. `filter()` według nazwy: `toLowerCase()` i `includes()`.
3. `filter()` według przedziału wagi.
4. Kopia wyników przez `[...filteredDogs]` i ewentualne `sort()`.
5. `map()` generujące `DogCard` z `key={dog.id}`.

Nie ma dodatkowego stanu z wynikami ani `useEffect`. Wyniki można obliczyć z danych i aktualnych ustawień, co eliminuje ryzyko rozjechania się kilku stanów. Kopiowanie przed `sort()` chroni oryginalną kolejność JSON. Wybór `default` pozostawia świeżo obliczoną kopię bez sortowania.

### Szczegóły

`useParams` pobiera `id` z dynamicznej części adresu. Parametr jest tekstem, więc `Number(id)` zamienia go na liczbę zgodną z identyfikatorami w JSON. `find()` zwraca pasującą rasę albo `undefined`. Warunek `if (!dog)` kończy renderowanie komunikatem przed próbą odczytania właściwości brakującego obiektu. Nieliczbowy tekst zamienia się na `NaN`, do którego nie pasuje żaden identyfikator.

### Wspólny stan ulubionych

Drzewo tras z `App.tsx`:

```tsx
<Route path="/dogs" element={<DogsLayout />}>
  <Route index element={<Dogs />} />
  <Route path=":id" element={<DogDetails />} />
</Route>
```

`DogsLayout` jest wspólnym rodzicem obu widoków. Przy zmianie z `/dogs` na `/dogs/1` nadal pasuje ta sama trasa rodzica `/dogs`; React Router zmienia jedynie dziecko wyświetlane przez `Outlet`. Rodzic pozostaje w tym samym miejscu drzewa Reacta i nie jest odmontowywany, więc jego `useState<number[]>([])` zachowuje ulubione.

`Outlet` przekazuje obiekt `{ favoriteIds, toggleFavorite }` zgodny z interfejsem `DogsOutletContext`. Dzieci odczytują go przez `useOutletContext<DogsOutletContext>()`. Lista wyświetla `favoriteIds.length`, a szczegóły sprawdzają `favoriteIds.includes(dog.id)` i wywołują otrzymany callback po kliknięciu przycisku.

```tsx
setFavoriteIds((currentIds) =>
  currentIds.includes(dogId)
    ? currentIds.filter((id) => id !== dogId)
    : [...currentIds, dogId],
)
```

Funkcyjna aktualizacja dostaje aktualną wartość stanu od Reacta. Jeżeli identyfikator istnieje, `filter()` go usuwa; jeżeli nie istnieje, powstaje nowa tablica z dodatkowym identyfikatorem. Dzięki sprawdzeniu `includes()` nie powstają duplikaty. Nowy stan powoduje ponowne renderowanie rodzica i aktualizację dzieci korzystających z przekazywanych danych. `DogCard` i `DogDetails` nie przechowują własnych kopii ulubionych.

## Sprawdzenie projektu — 30.11.2026

### Narzędzia automatyczne

- `npm run lint` — zakończone bez błędów.
- `npm run build` — zakończone bez błędów, w tym kompilacja TypeScript.
- Walidacja JSON przez skrypt Node z asercjami — dokładnie 20 różnych nazw i unikatowych liczbowych identyfikatorów, wymagane pola, liczbowe dodatnie wagi i ceny, niepuste nazwy i opisy. Kategorie: 5 małych, 5 średnich, 10 dużych; obecne wagi graniczne 5 i 10 kg.

### Sprawdzenie w przeglądarce

Scenariusze wykonano przez automatyczne sterowanie przeglądarką na lokalnym serwerze Vite, z odczytem wyrenderowanego interfejsu. Zakończono 44 sprawdzenia z poprawnym wynikiem. Nie jest to zestaw testów jednostkowych zapisany w repozytorium.

| Obszar | Sprawdzone zachowanie | Wynik |
| --- | --- | --- |
| Routing | Strona główna, lista, linki, szczegóły Chihuahua i ostatniej rasy | OK |
| Wyszukiwanie | `tErRi` znajduje trzy teriery; brak wyników daje komunikat; puste pole przywraca listę z aktywnym filtrem | OK |
| Sortowanie | Nazwy w polskim porządku, oba kierunki cen, powrót do dokładnej kolejności początkowej | OK |
| Waga | 5 kg zaliczone do małych, 10 kg do średnich, wszystkie duże powyżej 10 kg | OK |
| Współpraca kontrolek | Wyszukiwanie, waga i cena jednocześnie, także po innej kolejności zmian | OK |
| URL | Zmiany obu parametrów, zachowanie dodatkowego `extra=keep`, odświeżenie i otwarcie skopiowanego adresu | OK |
| Błędne parametry URL | Wartości domyślne i niezależna obsługa poprawnego drugiego parametru | OK |
| Historia przeglądarki | Wstecz i Dalej odtwarzają wartości kontrolek | OK |
| Niepoprawne szczegóły | `/dogs/999`, `/dogs/abc`, `/dogs/1.5` pokazują komunikat i powrót | OK |
| Ulubione | Pełny scenariusz dwóch ras, zachowanie stanu, usunięcie Chihuahua, licznik 1, powtórne przełączanie bez duplikatów | OK |
| Wygląd | Oględziny listy i szczegółów; wielokolumnowa siatka na komputerze, viewport 375 × 812 na telefonie; brak przewijania poziomego | OK |
| Konsola | Brak zarejestrowanych błędów przeglądarki po scenariuszach | OK |

Zachowanie ulubionych między widokami potwierdza również, że przejścia przez `Link` nie przeładowują dokumentu. Pełne przeładowanie wyzerowałoby lokalny stan.

Aby samodzielnie powtórzyć najważniejszy scenariusz:

1. Otwórz listę i szczegóły Chihuahua.
2. Dodaj Chihuahua do ulubionych i wróć na listę: licznik 1.
3. Otwórz Yorkshire Terrier, dodaj do ulubionych i wróć: licznik 2.
4. Otwórz Chihuahua: przycisk nadal pokazuje „Usuń z ulubionych”.
5. Usuń Chihuahua i wróć: licznik 1. Yorkshire Terrier nadal jest ulubiony.

Sprawdzenie na fizycznym telefonie i w innych przeglądarkach można wykonać dodatkowo; wykonany test telefonu dotyczy viewportu w przeglądarce.

## GitHub: branch, Pull Request i merge

Repozytorium: [dogs-app](https://github.com/yungm3jt1/dogs-app). Branch roboczy: `development`.

Wysłanie aktualnych commitów:

```sh
git switch development
git status
git push -u origin development
```

1. Otwórz [porównanie development z main](https://github.com/yungm3jt1/dogs-app/compare/main...development).
2. Sprawdź, czy base to `main`, a compare to `development`.
3. Wybierz „Create pull request”, opisz funkcje oraz wyniki lint, build i sprawdzeń przeglądarkowych.
4. Przejrzyj zmiany. Po zaakceptowaniu wybierz „Merge pull request” i potwierdź merge. Zwykły merge zachowuje commity etapów.
5. Po merge zaktualizuj lokalny `main`:

```sh
git switch main
git pull --ff-only origin main
```

Nie wykonano merge do `main`. `BrowserRouter` wymaga, aby ewentualny hosting aplikacji zwracał `index.html` także dla adresów takich jak `/dogs/1`; lokalny Vite zapewnia taką obsługę.

## Przygotowanie do obrony

| Pojęcie | Krótkie wyjaśnienie w tym projekcie |
| --- | --- |
| Propsy | Dane przekazywane od rodzica do dziecka, np. obiekt `dog` do `DogCard`. Dziecko nie zmienia otrzymanych propsów. |
| `useState` | Przechowuje wartość między renderowaniami i udostępnia funkcję do jej zmiany. Zmiana powoduje ponowne renderowanie, np. po wpisaniu frazy. |
| Kontrolowany input | Pole z `value` pochodzącym ze stanu i `onChange` aktualizującym ten stan. React jest źródłem jego aktualnej wartości. |
| `map()` | Tworzy nową tablicę, przekształcając każdy element. Tutaj zamienia obiekty ras na elementy `DogCard`. |
| `filter()` | Tworzy nową tablicę z elementami spełniającymi warunek. Służy do wyszukiwania, filtrowania wag i usuwania identyfikatora z ulubionych. |
| `find()` | Zwraca pierwszy pasujący element albo `undefined`. W szczegółach szuka rasy po identyfikatorze. |
| `sort()` | Ustawia kolejność elementów zgodnie z funkcją porównującą. Zmienia tablicę, na której jest wywołana. Wynik ujemny ustawia pierwszy element przed drugim. |
| Kopia przed sortowaniem | Chroni dane źródłowe przed mutacją. Dzięki temu nadal można odtworzyć kolejność z JSON. |
| `key` | Stabilny identyfikator elementu listy, dzięki któremu React dopasowuje elementy między renderowaniami. Używamy `dog.id`, nie indeksu listy. |
| `BrowserRouter` | Łączy routing Reacta z adresem URL i historią przeglądarki. `Routes` wybiera pasujący `Route`. |
| `Link` i `a` | `Link` obsługuje zwykłe wewnętrzne przejście przez router bez pobierania nowego dokumentu. Zwykłe `a` domyślnie wykonuje nawigację dokumentu. |
| `useParams` | Odczytuje dynamiczne fragmenty ścieżki, tutaj tekstowe `id` z `/dogs/:id`. |
| `useSearchParams` | Odczytuje i aktualizuje parametry po `?`. Tutaj jest źródłem ustawień sortowania i wielkości. |
| `Outlet` | Miejsce, w którym rodzic wyświetla aktualnie dopasowaną trasę dziecka. Może przekazywać dzieciom typowany kontekst. |
| Callback | Funkcja przekazana do innego komponentu lub funkcji. Tutaj szczegóły wywołują `toggleFavorite` otrzymane od rodzica. |
| Lifting state up | Przeniesienie współdzielonego stanu do najbliższego wspólnego rodzica. Ulubione należą do `DogsLayout`, bo korzystają z nich dwa widoki. |
| Trwałość ulubionych | Podczas przejść między trasami dzieci `/dogs` nadal jest dopasowane. `DogsLayout` pozostaje zamontowany i zachowuje stan. |
| Wyniki bez osobnego stanu | Wyniki wynikają z JSON, frazy i URL. Obliczamy je podczas renderowania, zamiast synchronizować kolejny stan za pomocą efektu. |

### Przykładowe pytania nauczyciela

1. **Dlaczego ulubione nie są w `DogDetails`?** Ten widok może zostać odmontowany po powrocie na listę. Wspólny rodzic żyje przez cały czas poruszania się w sekcji psów.
2. **Dlaczego `setFavoriteIds` otrzymuje funkcję?** Aktualizacja zależy od poprzedniej wartości. React przekazuje funkcji aktualny stan, także przy kolejkowaniu aktualizacji.
3. **Dlaczego nie ma `useEffect` do filtrowania?** To zwykłe obliczenie wyniku z aktualnych danych, a nie synchronizacja z systemem zewnętrznym.
4. **Co stanie się dla `?sort=xyz&size=small`?** Sortowanie będzie domyślne, a filtr małych psów nadal będzie działał.
5. **Co jest wynikiem `find()` dla `/dogs/999`?** `undefined`, dlatego najpierw sprawdzamy `if (!dog)`.
6. **Co się stanie, jeśli wywołamy `dogs.sort()` bez kopii?** Zmienimy dane źródłowe i utracimy oryginalną kolejność używaną przez opcję domyślną.
7. **Dlaczego nie porównujemy ceny jak tekstu?** Porządek tekstowy i liczbowy mogą się różnić. Różnica `firstDog.price - secondDog.price` porównuje liczby.
8. **Co się stanie po odświeżeniu?** URL zachowa sortowanie i wielkość. Lokalna fraza i ulubione wrócą do wartości początkowych.

### Niewielkie modyfikacje do samodzielnego przećwiczenia

To ćwiczenia, których nie dodano do zakresu aplikacji.

1. Wyświetl liczbę aktualnych wyników przez `sortedDogs.length` obok tytułu.
2. Dodaj opis rasy w `DogCard`, korzystając z istniejącego propa `dog`.
3. Dodaj sortowanie po wadze rosnąco: nowa opcja `select`, dopuszczenie wartości URL i przypadek w `switch`.
4. Dodaj przycisk czyszczenia wyszukiwania wywołujący `setSearchQuery('')`.
5. Zmień próg małych psów w kodzie i etykiecie, po czym sprawdź wartości graniczne.
6. Przenieś frazę wyszukiwania do URL jako `q`, usuwając wtedy jej lokalny `useState`, aby nadal miała jedno źródło prawdy.
