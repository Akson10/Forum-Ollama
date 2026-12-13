# 🎙️ Forum AI — AI Debate Arena

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Ollama](https://img.shields.io/badge/Ollama-Local_AI-black?logo=ollama)
![Status](https://img.shields.io/badge/Status-In_Development-orange)
![Offline](https://img.shields.io/badge/Offline-Supported-success)

**Forum AI** to aplikacja umożliwiająca przeprowadzanie automatycznych debat pomiędzy modelami sztucznej inteligencji.

Modele argumentują, odpowiadają na kontrargumenty, zamieniają się stanowiskami, a następnie anonimowo oceniają jakość przeprowadzonej debaty.

Całość działa lokalnie przy wykorzystaniu Ollamy, bez konieczności korzystania z płatnych API.

---

## ✨ Funkcje

- 🤖 Debaty pomiędzy dwoma modelami AI.
- 🔄 Automatyczna zamiana stanowisk.
- ⚖️ Anonimowy system oceniania.
- 👨‍⚖️ Możliwość wykorzystania trzech sędziów AI.
- 📊 Procentowe wyniki głosowania.
- 📝 Szczegółowe uzasadnienia werdyktów.
- 🔍 Automatyczne wykrywanie modeli Ollama.
- 💬 Wyświetlanie kolejnych wypowiedzi podczas debaty.
- 📥 Eksport pełnej debaty do pliku TXT.
- 🎨 Responsywny interfejs React.
- 🔒 Lokalne przetwarzanie danych.
- 🌐 Możliwość działania offline.
- 🧪 Tryb demonstracyjny bez modeli AI.

---

## 🧠 Jak działa aplikacja?

### 1. Wybór tematu

Użytkownik wprowadza dowolną tezę, przykładowo:

> Czy sztuczna inteligencja zastąpi programistów?

### 2. Pierwsza runda

| Model | Stanowisko |
|---|---|
| 🟠 Model A | ZA |
| 🔵 Model B | PRZECIW |

Każdy model przedstawia swoje argumenty, a następnie odpowiada na argumenty przeciwnika.

### 3. Zamiana stanowisk

W drugiej rundzie modele zamieniają się rolami i rozpoczynają debatę z pustym kontekstem.

| Model | Stanowisko |
|---|---|
| 🟠 Model A | PRZECIW |
| 🔵 Model B | ZA |

Dzięki temu można sprawdzić zdolność modeli do argumentowania z obu perspektyw.

### 4. Anonimowa ocena

Sędziowie otrzymują zapis obu rund z losowo przypisanymi oznaczeniami X oraz Y.

Nie otrzymują nazw uczestniczących modeli ani wcześniejszej historii generowania odpowiedzi.

Każdy sędzia ocenia:

- Logikę argumentacji.
- Wiarygodność przedstawionych przesłanek.
- Trafność kontrargumentów.
- Jakość odpowiedzi na argumenty przeciwnika.
- Umiejętność obrony obu stanowisk.

### 5. Ogłoszenie zwycięzcy

Każdy sędzia rozdziela 100 punktów pomiędzy uczestników oraz przedstawia uzasadnienie swojej decyzji.

Aplikacja oblicza średnią wszystkich poprawnych ocen.

---

## 📊 Przykładowy wynik

| Sędzia | 🟠 Model A | 🔵 Model B |
|---|---:|---:|
| Sędzia 1 | 65% | 35% |
| Sędzia 2 | 55% | 45% |
| Sędzia 3 | 60% | 40% |
| **Średnia** | **60%** | **40%** |

### 🏆 Zwycięzca — Model A

> Model A przedstawił bardziej spójne argumenty, skuteczniej odpowiadał na kontrargumenty oraz lepiej uzasadniał swoje stanowisko w obu rundach.

---

## ⚖️ Tryby oceniania

| Tryb | Opis |
|---|---|
| Obaj mówcy | Uczestnicy anonimowo oceniają debatę |
| Obaj mówcy + trzeci sędzia | Dwa uczestniczące modele oraz dodatkowy sędzia |
| Jeden niezależny sędzia | Jeden osobno wybrany model ocenia debatę |
| Trzech niezależnych sędziów | Trzy osobno skonfigurowane role sędziowskie |

Każdy tryb wykorzystuje osobne wywołania modelu dla oceniania.

---

## 🏗️ Architektura

```mermaid
flowchart TD
    A[Użytkownik] --> B[React Frontend]
    B --> C[Python Backend]
    C --> D[Ollama API]

    D --> E[Model A]
    D --> F[Model B]

    E --> G[Pierwsza runda]
    F --> G

    G --> H[Zamiana stanowisk]
    H --> I[Druga runda]

    I --> J[Anonimizacja debaty]
    J --> K[Ocena przez jury AI]

    K --> L[Obliczenie wyników]
    L --> M[Prezentacja wyników]
    M --> N[Eksport TXT]
```

---

## 🛠️ Technologie

| Technologia | Zastosowanie |
|---|---|
| Python | Backend i logika debaty |
| React 18 | Interfejs użytkownika |
| JavaScript | Obsługa interakcji |
| CSS | Stylowanie aplikacji |
| Ollama | Lokalne uruchamianie modeli AI |
| REST API | Komunikacja z modelami |
| NDJSON | Przesyłanie kolejnych zdarzeń debaty |
| esbuild | Budowanie frontendu |

---

## 📋 Wymagania

- Python 3.10 lub nowszy.
- Ollama.
- Minimum jeden lokalny model językowy do rzeczywistych debat.
- Przeglądarka internetowa.
- Node.js oraz npm — wyłącznie do modyfikowania i przebudowy frontendu.

Wymagania sprzętowe zależą od wybranych modeli językowych.

Dedykowana karta graficzna może znacząco przyspieszyć generowanie odpowiedzi.

---

## 🚀 Instalacja

### 1. Pobierz repozytorium

Pobierz projekt za pomocą opcji `Code → Download ZIP` na GitHubie lub sklonuj repozytorium przy użyciu Git.

### 2. Zainstaluj Ollamę

Pobierz instalator z oficjalnej strony:

https://ollama.com/download

Sprawdź poprawność instalacji:

```bash
ollama --version
```

### 3. Pobierz model AI

Przykładowo Gemma 4 E4B:

```bash
ollama pull gemma4:e4b
```

Możesz również pobrać dodatkowe modele:

```bash
ollama pull gemma3:4b
ollama pull qwen2.5:3b
ollama pull llama3.2:3b
```

Sprawdź listę zainstalowanych modeli:

```bash
ollama list
```

### 4. Uruchom Ollamę

Jeżeli serwer Ollamy nie działa w tle, wykonaj:

```bash
ollama serve
```

### 5. Uruchom aplikację

#### Windows

Kliknij dwukrotnie plik:

```text
Start.bat
```

Lub wykonaj w terminalu:

```bash
python serwer.py
```

#### Linux / macOS

```bash
python3 serwer.py
```

### 6. Otwórz aplikację

Przejdź do:

**http://127.0.0.1:8765**

Gotowe! Możesz rozpocząć pierwszą debatę.

---

## 🤖 Przykładowe modele

| Model | Identyfikator Ollama |
|---|---|
| Google Gemma 4 E4B | `gemma4:e4b` |
| Google Gemma 3 | `gemma3:4b` |
| Meta Llama 3.2 | `llama3.2:3b` |
| Alibaba Qwen 2.5 | `qwen2.5:3b` |

Pełna lista modeli dostępna jest w bibliotece Ollamy:

https://ollama.com/library

Aplikacja umożliwia wykorzystanie tego samego modelu po obu stronach debaty.

---

## ⚙️ Konfiguracja API

Aplikacja automatycznie komunikuje się z lokalnym serwerem Ollama.

| Parametr | Wartość |
|---|---|
| Ollama API | `http://127.0.0.1:11434` |
| Forum AI | `http://127.0.0.1:8765` |
| Klucz API | Niewymagany |
| Maksymalny czas oczekiwania na odpowiedź | 600 sekund |

### Endpointy aplikacji

| Metoda | Endpoint | Opis |
|---|---|---|
| GET | `/` | Interfejs aplikacji |
| GET | `/modele` | Lista dostępnych modeli |
| POST | `/debata` | Rozpoczęcie debaty |

### Endpointy Ollamy

| Metoda | Endpoint | Opis |
|---|---|---|
| GET | `/api/tags` | Pobieranie listy modeli |
| POST | `/api/chat` | Generowanie odpowiedzi |

---

## 📁 Struktura projektu

```text
Forum-Ollama/
├── app.jsx            # Kod źródłowy React
├── app.js             # Skompilowany frontend
├── style.css          # Style interfejsu
├── index.html         # Strona główna
├── serwer.py          # Serwer HTTP
├── debata.py          # Silnik debaty i integracja Ollama
├── package.json       # Zależności frontendu
├── package-lock.json  # Wersje zależności
├── Start.bat          # Uruchamianie na Windows
└── README.md          # Dokumentacja
```


---

## 🧪 Tryb demonstracyjny

Aplikacja zawiera wbudowany tryb demonstracyjny pozwalający sprawdzić działanie interfejsu bez instalowania modeli AI.

Kliknij przycisk:

**▷ Uruchom demo**

Tryb demonstracyjny wykorzystuje wcześniej przygotowane wypowiedzi oraz przykładowe wyniki.