# Apartament Aura — strona wynajem okazjonalny

Strona internetowa apartamentu na wynajem w Lwówku Śląskim.

## Technologie

- **HTML5** — struktura strony
- **[Tailwind CSS](https://tailwindcss.com/) (CDN)** — stylowanie, układ, responsywność
- **[Alpine.js](https://alpinejs.dev/) (CDN)** — interaktywność: galeria lightbox, menu mobilne
- **[Iconify / Solar icons](https://icon-sets.iconify.design/solar/)** — ikony
- **[Google Fonts](https://fonts.google.com/)** — czcionki: Cormorant Garamond (nagłówki), Inter (tekst)
- **Google Maps** — osadzona mapa z lokalizacją apartamentu

## Struktura plików

```
index.html      — cała strona
css/style.css   — czcionki i drobne style poza Tailwindem
js/main.js      — logika Alpine.js (galeria, menu mobilne)
```

## TODO

- [ ] Zamienić stockowe zdjęcia z Unsplash na własne (`js/main.js` → tablica `images`, zdjęcia w sekcji hero i "O apartamencie" w `index.html`)
- [ ] Wpisać prawdziwy e-mail i numer telefonu (stopka i sekcja kontakt)
- [ ] Podpiąć formularz kontaktowy — np. [Formspree](https://formspree.io/) (darmowy plan): utwórz konto, skopiuj ID i dodaj `action="https://formspree.io/f/TWÓJ_ID"` do `<form>` w `index.html`
- [ ] Rozważyć widget rezerwacji — jeśli apartament będzie na [Booking.com](https://www.booking.com/), można osadzić ich widget kalendarza dostępności bezpośrednio na stronie
- [ ] Uzupełnić linki do social mediów w stopce (Instagram, Facebook, Airbnb)
