---
title: "Zgoda na wyjazd dziecka za granicę"
categories: ["Notarialne"]
description: "Jednorazowa zgoda rodziców lub opiekunów prawnych na wyjazd małoletniego dziecka za granicę, opcjonalnie w wersji polsko-angielskiej."
groups:
  - id: parent1
    title: "Rodzic lub opiekun prawny"
    description: "Osoba wyrażająca zgodę na wyjazd dziecka."
  - id: parent2
    title: "Drugi rodzic lub opiekun prawny"
    description: "Druga osoba wyrażająca zgodę na wyjazd dziecka."
    showWhen: "both-parents=yes"
  - id: child
    title: "Dziecko"
    description: "Małoletni, który wyjeżdża za granicę."
  - id: companion
    title: "Osoba towarzysząca"
    description: "Dorosła osoba, pod której opieką dziecko będzie podróżować. Może to być także jeden z rodziców."
  - id: trip
    title: "Wyjazd"
    description: "Zgoda dotyczy jednego, konkretnego wyjazdu. Zgoda na wszystkie przyszłe wyjazdy do 18. roku życia powinna mieć formę aktu notarialnego."
  - id: extras
    title: "Dodatkowe elementy"
    description: "Niektóre kraje i przewoźnicy wymagają poświadczenia podpisu u notariusza lub tłumaczenia przysięgłego. Sprawdź wymogi na travel.msz.gov.pl lub w ambasadzie."
fields:
  - { id: city, label: "Miejscowość", placeholder: "np. Warszawa" }
  - { id: date, label: "Data sporządzenia", type: date, default: today }
  - { id: both-parents, label: "Zgodę wyrażają oboje rodzice (opiekunowie prawni)", type: checkbox, checked: false, hint: "Najbezpieczniej, gdy podpisują oboje. Jeśli dziecko jedzie z jednym rodzicem, drugi ma prawo żądać powrotu dziecka do Polski, a przy braku porozumienia można zwrócić się do sądu opiekuńczego." }

  - { id: parent1-role, label: "Rola", type: choice, group: parent1, options: [{ value: mother, label: "Matka" }, { value: father, label: "Ojciec" }, { value: guardian, label: "Opiekun prawny" }] }
  - { id: parent1-name, label: "Imię i nazwisko", group: parent1, placeholder: "np. Anna Nowak" }
  - { id: parent1-address, label: "Adres zamieszkania", group: parent1, placeholder: "np. ul. Długa 5/12, 00-001 Warszawa" }
  - { id: parent1-pesel, label: "PESEL", group: parent1, placeholder: "11 cyfr", inputmode: numeric, maxlength: 11 }
  - { id: parent1-id, label: "Seria i numer dokumentu", group: parent1, placeholder: "np. ABC 123456" }
  - { id: parent1-id-kind, label: "Rodzaj dokumentu", type: choice, group: parent1, options: [{ value: card, label: "Dowód osobisty" }, { value: passport, label: "Paszport" }] }
  - { id: parent1-phone, label: "Telefon kontaktowy", group: parent1, placeholder: "np. +48 600 100 200", inputmode: tel }

  - { id: parent2-role, label: "Rola", type: choice, group: parent2, options: [{ value: father, label: "Ojciec" }, { value: mother, label: "Matka" }, { value: guardian, label: "Opiekun prawny" }] }
  - { id: parent2-name, label: "Imię i nazwisko", group: parent2, placeholder: "np. Piotr Nowak" }
  - { id: parent2-address, label: "Adres zamieszkania", group: parent2, placeholder: "np. ul. Długa 5/12, 00-001 Warszawa" }
  - { id: parent2-pesel, label: "PESEL", group: parent2, placeholder: "11 cyfr", inputmode: numeric, maxlength: 11 }
  - { id: parent2-id, label: "Seria i numer dokumentu", group: parent2, placeholder: "np. ABC 123456" }
  - { id: parent2-id-kind, label: "Rodzaj dokumentu", type: choice, group: parent2, options: [{ value: card, label: "Dowód osobisty" }, { value: passport, label: "Paszport" }] }
  - { id: parent2-phone, label: "Telefon kontaktowy", group: parent2, placeholder: "np. +48 600 100 200", inputmode: tel }

  - { id: child-name, label: "Imię i nazwisko", group: child, placeholder: "np. Jan Nowak" }
  - { id: child-birth, label: "Data urodzenia", type: date, group: child }
  - { id: child-pesel, label: "PESEL", group: child, placeholder: "11 cyfr", inputmode: numeric, maxlength: 11 }
  - { id: child-address, label: "Adres zamieszkania", group: child, placeholder: "np. ul. Długa 5/12, 00-001 Warszawa" }
  - { id: child-id, label: "Seria i numer dokumentu", group: child, placeholder: "np. AB 1234567" }
  - { id: child-id-kind, label: "Rodzaj dokumentu", type: choice, group: child, options: [{ value: passport, label: "Paszport" }, { value: card, label: "Dowód osobisty" }] }

  - { id: companion-name, label: "Imię i nazwisko", group: companion, placeholder: "np. Ewa Kowalska" }
  - { id: companion-pesel, label: "PESEL", group: companion, placeholder: "11 cyfr", inputmode: numeric, maxlength: 11 }
  - { id: companion-id, label: "Seria i numer dokumentu", group: companion, placeholder: "np. AB 1234567" }
  - { id: companion-id-kind, label: "Rodzaj dokumentu", type: choice, group: companion, options: [{ value: passport, label: "Paszport" }, { value: card, label: "Dowód osobisty" }] }
  - { id: companion-phone, label: "Telefon kontaktowy", group: companion, placeholder: "np. +48 600 100 200", inputmode: tel }

  - { id: destination, label: "Kraj (kraje) docelowy", group: trip, placeholder: "np. Hiszpania" }
  - { id: trip-from, label: "Data wyjazdu", type: date, group: trip }
  - { id: trip-to, label: "Data powrotu", type: date, group: trip }

  - { id: medical, label: "Zgoda na udzielenie dziecku niezbędnej pomocy medycznej", type: checkbox, group: extras, checked: true }
  - { id: english, label: "Dodaj angielskie tłumaczenie (wersja PL/EN)", type: checkbox, group: extras, checked: true, hint: "Przydatne przy kontroli granicznej za granicą. To nie jest tłumaczenie przysięgłe, więc nie ma mocy urzędowej." }
  - { id: other-parent-informed, label: "Oświadczam, że drugi rodzic wie o wyjeździe i wyraża na niego zgodę", type: checkbox, group: extras, checked: true, showWhen: "both-parents=no", hint: "Zaznacz tylko, jeśli to prawda." }
---

<div class="mb-2 text-right text-sm">
  <span data-field="city">[miejscowość]</span>, dnia <span data-field="date">[data]</span> r.
</div>

<h2 class="text-center font-bold text-lg mt-4 mb-1 uppercase tracking-wide">Zgoda na wyjazd dziecka za granicę</h2>
<p data-show-when="english=yes" class="text-center text-sm italic text-gray-600 mt-0 mb-4">Consent for a minor child to travel abroad</p>

<div class="grid grid-cols-2 gap-6 mb-3 text-sm leading-snug">
  <div>
    <strong><span data-choice="parent1-role" data-mother="Matka" data-father="Ojciec" data-guardian="Opiekun prawny">Matka</span></strong><span data-show-when="english=yes" class="text-gray-600"> / <span data-choice="parent1-role" data-mother="Mother" data-father="Father" data-guardian="Legal guardian">Mother</span></span><br>
    <span data-field="parent1-name">[imię i nazwisko]</span><br>
    <span data-field="parent1-address">[adres zamieszkania]</span><br>
    PESEL: <span data-field="parent1-pesel">[PESEL]</span><br>
    <span data-choice="parent1-id-kind" data-card="Dowód osobisty" data-passport="Paszport">Dowód osobisty</span>: <span data-field="parent1-id">[seria i numer]</span><br>
    Tel.: <span data-field="parent1-phone">[telefon]</span>
  </div>
  <div data-show-when="both-parents=yes">
    <strong><span data-choice="parent2-role" data-father="Ojciec" data-mother="Matka" data-guardian="Opiekun prawny">Ojciec</span></strong><span data-show-when="english=yes" class="text-gray-600"> / <span data-choice="parent2-role" data-father="Father" data-mother="Mother" data-guardian="Legal guardian">Father</span></span><br>
    <span data-field="parent2-name">[imię i nazwisko]</span><br>
    <span data-field="parent2-address">[adres zamieszkania]</span><br>
    PESEL: <span data-field="parent2-pesel">[PESEL]</span><br>
    <span data-choice="parent2-id-kind" data-card="Dowód osobisty" data-passport="Paszport">Dowód osobisty</span>: <span data-field="parent2-id">[seria i numer]</span><br>
    Tel.: <span data-field="parent2-phone">[telefon]</span>
  </div>
</div>

<div class="mb-3 text-sm leading-snug">
  <strong>Dziecko</strong><span data-show-when="english=yes" class="text-gray-600"> / Child</span><br>
  <span data-field="child-name">[imię i nazwisko dziecka]</span>, data urodzenia: <span data-field="child-birth">[data urodzenia]</span> r.<br>
  <span data-field="child-address">[adres zamieszkania]</span><br>
  PESEL: <span data-field="child-pesel">[PESEL]</span>; <span data-choice="child-id-kind" data-card="dowód osobisty" data-passport="paszport">paszport</span>: <span data-field="child-id">[seria i numer]</span>
</div>

<div class="mb-3 text-sm leading-snug">
  <strong>Osoba towarzysząca</strong><span data-show-when="english=yes" class="text-gray-600"> / Accompanying adult</span><br>
  <span data-field="companion-name">[imię i nazwisko]</span><br>
  PESEL: <span data-field="companion-pesel">[PESEL]</span>; <span data-choice="companion-id-kind" data-card="dowód osobisty" data-passport="paszport">paszport</span>: <span data-field="companion-id">[seria i numer]</span><br>
  Tel.: <span data-field="companion-phone">[telefon]</span>
</div>

<p class="mt-4 mb-1 text-sm leading-snug">
  <span data-show-when="both-parents=no" class="hidden">Wyrażam</span><span data-show-when="both-parents=yes">Wyrażamy</span> zgodę na wyjazd dziecka <strong data-field="child-name">[imię i nazwisko dziecka]</strong> do: <strong data-field="destination">[kraj docelowy]</strong>, w terminie od <span data-field="trip-from">[data wyjazdu]</span> r. do <span data-field="trip-to">[data powrotu]</span> r., pod opieką osoby towarzyszącej wskazanej powyżej.
</p>
<p data-show-when="english=yes" class="mt-0 mb-3 text-xs italic text-gray-600 leading-snug">
  <span data-show-when="both-parents=no" class="hidden">I consent</span><span data-show-when="both-parents=yes">We consent</span> to the travel of the above-mentioned child to <span data-field="destination">[country]</span> from <span data-field="trip-from">[departure date]</span> to <span data-field="trip-to">[return date]</span>, in the care of the accompanying adult named above.
</p>

<p class="mt-0 mb-1 text-sm leading-snug">
  Zgoda dotyczy wyłącznie wyżej wskazanego wyjazdu<span data-show-when="medical=yes"> i obejmuje udzielenie dziecku niezbędnej pomocy medycznej w czasie pobytu za granicą</span>.
</p>
<p data-show-when="english=yes" class="mt-0 mb-3 text-xs italic text-gray-600 leading-snug">
  This consent applies only to the trip specified above<span data-show-when="medical=yes"> and includes necessary medical care for the child during the stay abroad</span>.
</p>

<p data-show-when="both-parents=no;other-parent-informed=yes" class="hidden mt-0 mb-1 text-sm leading-snug">
  Oświadczam, że drugi rodzic dziecka został poinformowany o wyjeździe i wyraża na niego zgodę.
</p>
<p data-show-when="both-parents=no;other-parent-informed=yes;english=yes" class="hidden mt-0 mb-3 text-xs italic text-gray-600 leading-snug">
  I declare that the child's other parent has been informed of the trip and consents to it.
</p>

<div class="mt-12 grid grid-cols-2 gap-6 text-xs">
  <div class="text-center">
    <div class="border-b border-black mb-2"></div>
    <span>(czytelny podpis rodzica / opiekuna prawnego)</span>
    <span data-show-when="english=yes" class="block italic text-gray-600">(handwritten signature of the parent / legal guardian)</span>
  </div>
  <div data-show-when="both-parents=yes" class="text-center">
    <div class="border-b border-black mb-2"></div>
    <span>(czytelny podpis rodzica / opiekuna prawnego)</span>
    <span data-show-when="english=yes" class="block italic text-gray-600">(handwritten signature of the parent / legal guardian)</span>
  </div>
</div>